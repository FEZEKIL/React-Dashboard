import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DashboardLayout } from './layouts/DashboardLayout';
import { Overview } from './pages/Overview';
import { ProjectsPage } from './pages/ProjectsPage';
import { TaskBoardPage } from './pages/TaskBoardPage';
import { GanttChartPage } from './pages/GanttChartPage';
import { TimelinePage } from './pages/TimelinePage';
import { ResourcesPage } from './pages/ResourcesPage';
import { UsersPage } from './pages/UsersPage';
import { SettingsPage } from './pages/SettingsPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Overview />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="tasks" element={<TaskBoardPage />} />
          <Route path="gantt" element={<GanttChartPage />} />
          <Route path="timeline" element={<TimelinePage />} />
          <Route path="resources" element={<ResourcesPage />} />
          <Route path="team" element={<UsersPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
