import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AcademicOfficeDashboard.css";


function MenuIcon({ name }) {
    const common = {
        width: 19,
        height: 19,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.7,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": true,
    };

    const paths = {
        overview: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9" /><path d="M9 20v-6h6v6" /></>,
        students: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a6 6 0 0 1 12 0v1" /><path d="M16 5.5a3 3 0 0 1 0 5.8" /><path d="M18 14a5 5 0 0 1 3 5v1" /></>,
        registration: <><path d="M12 5v14M5 12h14" /></>,
        performance: <><path d="M4 19V5" /><path d="M4 19h17" /><path d="M8 15v-4M13 15V7M18 15V9" /></>,
        calendar: <><rect x="3.5" y="5" width="17" height="16" rx="2" /><path d="M7.5 3v4M16.5 3v4M3.5 10h17" /></>,
        profile: <><circle cx="12" cy="8" r="3.2" /><path d="M5 21a7 7 0 0 1 14 0" /></>,
        logout: <><path d="M10 17l5-5-5-5M15 12H3" /><path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" /></>,
    };

    return <svg {...common}>{paths[name]}</svg>;
}

function HamburgerIcon() {
    return (
        <span className="hamburger-lines" aria-hidden="true">
            <span />
            <span />
            <span />
        </span>
    );
}
\nconst classData = [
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
    { label: "OVERVIEW", icon: "overview", path: "/academic_office" },
    { label: "STUDENTS", icon: "students", path: "/academic-office/students" },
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
    const [activeMenu, setActiveMenu] = useState("OVERVIEW");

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
                    <HamburgerIcon />
                    {!sidebarCollapsed && <span>COLLAPSE MENU</span>}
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
                            <span className="menu-icon"><MenuIcon name={item.icon} /></span>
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
                        <span className="menu-icon"><MenuIcon name="profile" /></span>
                        {!sidebarCollapsed && <span>MY PROFILE</span>}
                    </button>

                    <button
                        className="sidebar-link logout-link"
                        onClick={handleLogout}
                        title={sidebarCollapsed ? "Log out" : ""}
                    >
                        <span className="menu-icon"><MenuIcon name="logout" /></span>
                        {!sidebarCollapsed && <span>LOG OUT</span>}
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
                            <h1>Good Day, Academic Office</h1>
                            <p className="page-subtitle">
                                Here is your school overview and what needs your attention.
                            </p>
                        </div>

                        <button
                            className="primary-button"
                            onClick={() => navigate("/academic-office/registration")}
                        >
                            <span>＋</span> REGISTER STUDENT
                        </button>
                    </section>

                    <section className="term-banner">
                        <div className="term-information">
                            <span>CURRENT ACADEMIC TERM</span>
                            <h2>Term 1 · 2026</h2>
                            <p>Week 3 of 12 · Registration and early-term follow-up</p>
                        </div>

                        <div className="term-progress">
                            <div className="progress-label">
                                <span>TERM PROGRESS</span>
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
                            <div className="stat-label">TOTAL STUDENTS</div>
                            <div className="stat-value">
                                {totalStudents.toLocaleString()}
                            </div>
                            <p className="stat-footnote">Across all classes</p>
                        </article>

                        <article className="stat-card">
                            <div className="stat-icon blue-icon">▤</div>
                            <div className="stat-label">CLASSES</div>
                            <div className="stat-value">{classData.length}</div>
                            <p className="stat-footnote">Pre-primary to P7</p>
                        </article>

                        <article className="stat-card">
                            <div className="stat-icon red-icon">⌂</div>
                            <div className="stat-label">FULL CLASSES</div>
                            <div className="stat-value">{fullClasses}</div>
                            <p className="stat-footnote">Require capacity attention</p>
                        </article>

                        <article className="stat-card">
                            <div className="stat-icon amber-icon">✓</div>
                            <div className="stat-label">TERM REMINDERS</div>
                            <div className="stat-value">{activities.length}</div>
                            <p className="stat-footnote">Activities to follow up</p>
                        </article>
                    </section>

                    <section className="dashboard-grid">
                        <article className="content-card class-card">
                            <div className="card-heading">
                                <div>
                                    <h2>STUDENT POPULATION</h2>
                                    <p>ENROLMENT AND AVAILABLE SPACES BY CLASS</p>
                                </div>

                                <button
                                    className="text-button"
                                    onClick={() => navigate("/academic-office/students")}
                                >
                                    VIEW STUDENTS →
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
                                        <h2>ACADEMIC PERFORMANCE</h2>
                                        <p>OVERVIEW OF RECORDED CLASS RESULTS</p>
                                    </div>
                                </div>

                                <div className="performance-placeholder">
                                    <strong>PERFORMANCE INSIGHTS</strong>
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
                                        VIEW PERFORMANCE →
                                    </button>
                                </div>
                            </article>

                            <article
                                className="content-card priorities-card"
                                id="priority-section"
                            >
                                <div className="card-heading">
                                    <div>
                                        <h2>TERM PRIORITIES</h2>
                                        <p>ACTIVITIES REQUIRING ATTENTION</p>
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
                                    OPEN ACADEMIC CALENDAR →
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
