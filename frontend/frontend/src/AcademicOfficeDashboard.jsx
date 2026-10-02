import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AcademicOfficeDashboard.css";

const classData = [
    { name: "Pre-Primary", enrolled: 42, capacity: 50 },
    { name: "Primary 1", enrolled: 48, capacity: 60 },
    { name: "Primary 2", enrolled: 55, capacity: 60 },
    { name: "Primary 3", enrolled: 60, capacity: 60 },
    { name: "Primary 4", enrolled: 42, capacity: 55 },
    { name: "Primary 5", enrolled: 45, capacity: 60 },
    { name: "Primary 6", enrolled: 40, capacity: 55 },
    { name: "Primary 7", enrolled: 35, capacity: 50 },
];

const activities = [
    {
        title: "Complete student registration",
        detail: "Review incomplete student records",
        week: "This week",
        type: "warning",
    },
    {
        title: "Review class enrolment",
        detail: "Check classes nearing capacity",
        week: "This week",
        type: "info",
    },
    {
        title: "Beginning-of-term assessments",
        detail: "Review the assessment schedule",
        week: "Upcoming",
        type: "success",
    },
];

const menuItems = [
    { label: "Overview", icon: "⌂", path: "/academic_office" },
    { label: "Students", icon: "♙", path: "/academic-office/students" },
    {
        label: "Registration",
        icon: "＋",
        path: "/academic-office/registration",
    },
    {
        label: "Performance",
        icon: "▥",
        path: "/academic-office/performance",
    },
    {
        label: "Academic Calendar",
        icon: "▦",
        path: "/academic-office/calendar",
    },
];

function AcademicOfficeDashboard() {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [activeMenu, setActiveMenu] = useState("Overview");

    const navigate = useNavigate();

    const totalStudents = classData.reduce(
        (total, item) => total + item.enrolled,
        0
    );

    const fullClasses = classData.filter(
        (item) => item.enrolled >= item.capacity
    ).length;

    const handleNavigation = (item) => {
        setActiveMenu(item.label);
        navigate(item.path);
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    return (
        <div
            className={`academic-layout ${sidebarCollapsed ? "sidebar-collapsed" : ""
                }`}
        >
            <aside className="academic-sidebar">
                <div className="sidebar-brand">
                    <div className="school-logo">SJ</div>

                    {!sidebarCollapsed && (
                        <div className="school-brand-text">
                            <strong>St Juliana</strong>
                            <span>Primary School</span>
                        </div>
                    )}
                </div>

                <button
                    className="sidebar-toggle"
                    onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                    title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                    aria-label="Toggle sidebar"
                >
                    <span>{sidebarCollapsed ? "»" : "«"}</span>
                    {!sidebarCollapsed && <span>Collapse menu</span>}
                </button>

                <div className="sidebar-section-label">
                    {!sidebarCollapsed && "WORKSPACE"}
                </div>

                <nav className="sidebar-navigation">
                    {menuItems.map((item) => (
                        <button
                            key={item.label}
                            className={`sidebar-link ${activeMenu === item.label ? "active" : ""
                                }`}
                            onClick={() => handleNavigation(item)}
                            title={sidebarCollapsed ? item.label : ""}
                        >
                            <span className="menu-icon">{item.icon}</span>
                            {!sidebarCollapsed && <span>{item.label}</span>}
                        </button>
                    ))}
                </nav>

                <div className="sidebar-bottom">
                    <button
                        className="sidebar-link"
                        onClick={() => navigate("/academic-office/profile")}
                        title={sidebarCollapsed ? "My Profile" : ""}
                    >
                        <span className="menu-icon">♙</span>
                        {!sidebarCollapsed && <span>My Profile</span>}
                    </button>

                    <button
                        className="sidebar-link logout-link"
                        onClick={handleLogout}
                        title={sidebarCollapsed ? "Log out" : ""}
                    >
                        <span className="menu-icon">↪</span>
                        {!sidebarCollapsed && <span>Log out</span>}
                    </button>

                    {!sidebarCollapsed && (
                        <div className="sidebar-user">
                            <div className="user-avatar">AO</div>
                            <div className="sidebar-user-details">
                                <strong>Academic Office</strong>
                                <span>Administrator</span>
                            </div>
                        </div>
                    )}
                </div>
            </aside>

            <main className="academic-main">
                <header className="academic-topbar">
                    <div>
                        <span className="breadcrumb">Workspace /</span>
                        <strong> Academic Office</strong>
                    </div>

                    <div className="topbar-actions">
                        <button
                            className="notification-button"
                            title="Notifications"
                            onClick={() => {
                                document
                                    .getElementById("priority-section")
                                    ?.scrollIntoView({ behavior: "smooth" });
                            }}
                        >
                            ♧ <span className="notification-dot" />
                        </button>

                        <div className="topbar-user">
                            <div className="user-avatar">AO</div>
                            <div>
                                <strong>Academic Office</strong>
                                <span>Administrator</span>
                            </div>
                        </div>
                    </div>
                </header>

                <div className="academic-content">
                    <section className="page-heading">
                        <div>
                            <p className="eyebrow">SCHOOL MANAGEMENT SYSTEM</p>
                            <h1>Good day, Academic Office!</h1>
                            <p className="page-subtitle">
                                Here is your school overview and what needs your attention.
                            </p>
                        </div>

                        <button
                            className="primary-button"
                            onClick={() => navigate("/academic-office/registration")}
                        >
                            <span>＋</span> Register student
                        </button>
                    </section>

                    <section className="term-banner">
                        <div className="term-icon">▦</div>

                        <div className="term-information">
                            <span>CURRENT ACADEMIC TERM</span>
                            <h2>Term 1 · 2026</h2>
                            <p>Week 3 of 12 · Registration and early-term follow-up</p>
                        </div>

                        <div className="term-progress">
                            <div className="progress-label">
                                <span>Term progress</span>
                                <strong>25%</strong>
                            </div>
                            <div className="progress-track">
                                <div className="progress-fill" style={{ width: "25%" }} />
                            </div>
                        </div>
                    </section>

                    <section className="statistics-grid">
                        <article className="stat-card">
                            <div className="stat-icon green-icon">♙</div>
                            <div className="stat-label">Total students</div>
                            <div className="stat-value">
                                {totalStudents.toLocaleString()}
                            </div>
                            <p className="stat-footnote">Across all classes</p>
                        </article>

                        <article className="stat-card">
                            <div className="stat-icon blue-icon">▤</div>
                            <div className="stat-label">Classes</div>
                            <div className="stat-value">{classData.length}</div>
                            <p className="stat-footnote">Pre-primary to P7</p>
                        </article>

                        <article className="stat-card">
                            <div className="stat-icon red-icon">⌂</div>
                            <div className="stat-label">Full classes</div>
                            <div className="stat-value">{fullClasses}</div>
                            <p className="stat-footnote">Require capacity attention</p>
                        </article>

                        <article className="stat-card">
                            <div className="stat-icon amber-icon">✓</div>
                            <div className="stat-label">Term reminders</div>
                            <div className="stat-value">{activities.length}</div>
                            <p className="stat-footnote">Activities to follow up</p>
                        </article>
                    </section>

                    <section className="dashboard-grid">
                        <article className="content-card class-card">
                            <div className="card-heading">
                                <div>
                                    <h2>Student population</h2>
                                    <p>Enrolment and available spaces by class</p>
                                </div>

                                <button
                                    className="text-button"
                                    onClick={() => navigate("/academic-office/students")}
                                >
                                    View students →
                                </button>
                            </div>

                            <div className="class-list">
                                {classData.map((item) => {
                                    const percentage = Math.min(
                                        (item.enrolled / item.capacity) * 100,
                                        100
                                    );
                                    const isFull = item.enrolled >= item.capacity;
                                    const isNearFull = percentage >= 90 && !isFull;

                                    return (
                                        <div className="class-row" key={item.name}>
                                            <div className="class-row-top">
                                                <span className="class-name">{item.name}</span>

                                                <div className="class-enrolment">
                                                    <strong>
                                                        {item.enrolled}/{item.capacity}
                                                    </strong>
                                                    <span
                                                        className={`capacity-badge ${isFull
                                                                ? "capacity-full"
                                                                : isNearFull
                                                                    ? "capacity-near"
                                                                    : "capacity-available"
                                                            }`}
                                                    >
                                                        {isFull
                                                            ? "Full"
                                                            : isNearFull
                                                                ? "Nearly full"
                                                                : "Available"}
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="capacity-track">
                                                <div
                                                    className={`capacity-fill ${isFull
                                                            ? "fill-full"
                                                            : isNearFull
                                                                ? "fill-near"
                                                                : ""
                                                        }`}
                                                    style={{ width: `${percentage}%` }}
                                                />
                                            </div>

                                            <div className="spaces-label">
                                                {Math.max(item.capacity - item.enrolled, 0)} spaces
                                                remaining
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="card-footer-note">
                                <span>ⓘ</span>
                                Class capacity will be checked during registration.
                            </div>
                        </article>

                        <div className="right-column">
                            <article className="content-card performance-card">
                                <div className="card-heading">
                                    <div>
                                        <h2>Academic performance</h2>
                                        <p>Overview of recorded class results</p>
                                    </div>
                                </div>

                                <div className="performance-placeholder">
                                    <div className="performance-placeholder-icon">▥</div>
                                    <strong>Performance insights</strong>
                                    <p>
                                        Class comparisons and students needing support will appear
                                        here once assessment results are available.
                                    </p>
                                    <button
                                        className="text-button"
                                        onClick={() =>
                                            navigate("/academic-office/performance")
                                        }
                                    >
                                        View performance →
                                    </button>
                                </div>
                            </article>

                            <article
                                className="content-card priorities-card"
                                id="priority-section"
                            >
                                <div className="card-heading">
                                    <div>
                                        <h2>Term priorities</h2>
                                        <p>Activities to keep on your radar</p>
                                    </div>
                                </div>

                                <div className="activity-list">
                                    {activities.map((activity, index) => (
                                        <div className="activity-item" key={activity.title}>
                                            <div className={`activity-marker ${activity.type}`}>
                                                {index + 1}
                                            </div>

                                            <div className="activity-details">
                                                <strong>{activity.title}</strong>
                                                <p>{activity.detail}</p>
                                                <span className="activity-week">
                                                    {activity.week}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <button
                                    className="text-button calendar-link"
                                    onClick={() => navigate("/academic-office/calendar")}
                                >
                                    Open academic calendar →
                                </button>
                            </article>
                        </div>
                    </section>

                    <footer className="academic-footer">
                        St Juliana Primary School · School Management Information System
                    </footer>
                </div>
            </main>
        </div>
    );
}

export default AcademicOfficeDashboard;
