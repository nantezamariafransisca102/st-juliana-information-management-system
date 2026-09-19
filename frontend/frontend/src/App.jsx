import Dashboard from "./Dashboard";

return (
  <Routes>
    <Route path="/" element={<LoginPage />} />
    <Route path="/teacher" element={<Dashboard />} />
    <Route path="/headteacher" element={<Dashboard />} />
    <Route path="/bursar" element={<Dashboard />} />
    <Route path="/deputy_headteacher" element={<Dashboard />} />
    <Route path="/academic_office" element={<Dashboard />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);