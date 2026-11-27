import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import type { Issue, IssueStatus } from "./types/issue";
import { Layout } from "./components/Layout";
import { Dashboard } from "./pages/Dashboard";
import { Issues } from "./pages/Issues";
import { CreateIssue } from "./pages/CreateIssue";
import { IssueDetails } from "./pages/IssueDetails";

const STORAGE_KEY = "bugboard_issues";

const SAMPLE_ISSUES: Issue[] = [
  {
    id: "issue-1",
    title: "Login button does not work",
    description:
    "Clicking the Sign In button on the login page does not trigger form submission in Chrome or Safari.",
    status: "Open",
    priority: "High",
    category: "Auth",
    createdAt: "25 Nov 2026",
  },
{
  id: "issue-2",
  title: "Navbar overlaps content",
  description:
  "On screens narrower than 768px, the top navigation bar covers the first heading of the page.",
  status: "In Progress",
  priority: "Medium",
  category: "UI",
  createdAt: "26 Nov 2026",
},
{
  id: "issue-3",
  title: "Profile image not loading",
  description:
  "User avatars return a broken image icon when the uploaded file is in PNG format.",
  status: "Open",
  priority: "Low",
  category: "Media",
  createdAt: "27 Nov 2026",
},
{
  id: "issue-4",
  title: "Dark mode button broken",
  description:
  "Toggling dark mode updates the icon state but does not apply dark theme styles to cards.",
  status: "Resolved",
  priority: "Medium",
  category: "UI",
  createdAt: "28 Nov 2026",
},
];

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function loadInitialIssues(): Issue[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) {
      return JSON.parse(saved) as Issue[];
    }
  } catch (error) {
    console.error("Failed to read issues from localStorage:", error);
  }
  return SAMPLE_ISSUES;
}

export function App() {
  const [issues, setIssues] = useState<Issue[]>(loadInitialIssues);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(issues));
    } catch (error) {
      console.error("Failed to save issues to localStorage:", error);
    }
  }, [issues]);

  const handleAddIssue = (newIssueData: Omit<Issue, "id" | "createdAt">) => {
    const newIssue: Issue = {
      ...newIssueData,
      id:
      typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `issue-${Date.now()}`,
      createdAt: formatDate(new Date()),
    };

    setIssues((prevIssues) => [newIssue, ...prevIssues]);
  };

  const handleUpdateStatus = (id: string, newStatus: IssueStatus) => {
    setIssues((prevIssues) =>
    prevIssues.map((issue) =>
    issue.id === id ? { ...issue, status: newStatus } : issue
    )
    );
  };

  const handleDeleteIssue = (id: string) => {
    setIssues((prevIssues) => prevIssues.filter((issue) => issue.id !== id));
  };

  return (
    <Layout>
    <Routes>
    <Route path="/" element={<Dashboard issues={issues} />} />
    <Route path="/issues" element={<Issues issues={issues} />} />
    <Route
    path="/issues/new"
    element={<CreateIssue onAddIssue={handleAddIssue} />}
    />
    <Route
    path="/issues/:id"
    element={
      <IssueDetails
      issues={issues}
      onUpdateStatus={handleUpdateStatus}
      onDeleteIssue={handleDeleteIssue}
      />
    }
    />
    <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </Layout>
  );
}

export default App;
