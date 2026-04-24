import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import TeacherWorkspace from './screens/TeacherWorkspace';
import CreateTextbook from './screens/CreateTextbook';
import TextbookDetail from './screens/TextbookDetail';
import TextbookEditor from './screens/TextbookEditor';
import StudentDashboard from './screens/StudentDashboard';
import StudentReader from './screens/StudentReader';
import TextbookLibrary from './screens/TextbookLibrary';
import ResourceManager from './screens/ResourceManager';
import QuestionBank from './screens/QuestionBank';
import AICenter from './screens/AICenter';
import DataAnalysis from './screens/DataAnalysis';
import VersionHistory from './screens/VersionHistory';
import ReleaseConfig from './screens/ReleaseConfig';
import AdminDashboard from './screens/AdminDashboard';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/teacher/library" />} />
      
      {/* Teacher Routes */}
      <Route path="/teacher" element={<Layout />}>
        <Route path="library" element={<TextbookLibrary />} />
        <Route path="workspace" element={<TeacherWorkspace />} />
        <Route path="create-textbook" element={<CreateTextbook />} />
        <Route path="textbook/:id/data" element={<DataAnalysis />} />
        <Route path="textbook/:id/versions" element={<VersionHistory />} />
        <Route path="textbook/:id/release" element={<ReleaseConfig />} />
        <Route path="resources" element={<ResourceManager />} />
        <Route path="questions" element={<QuestionBank />} />
        <Route path="data" element={<DataAnalysis />} />
        <Route path="ai-center" element={<AICenter />} />
        <Route index element={<Navigate to="library" replace />} />
      </Route>

      <Route path="/teacher/editor/:id" element={<TextbookEditor />} />

      {/* Admin Route */}
      <Route path="/admin" element={<Layout />}>
        <Route index element={<AdminDashboard />} />
      </Route>

      {/* Student Routes */}
      <Route path="/student" element={<Layout />}>
        <Route path="library" element={<TextbookLibrary />} />
        <Route path="my-learning" element={<StudentDashboard />} />
        <Route path="data" element={<StudentDashboard />} />
        <Route index element={<Navigate to="library" replace />} />
      </Route>

      <Route path="/student/textbook/:id" element={<TextbookDetail />} />
      <Route path="/student/reader/:textbookId" element={<StudentReader />} />
      <Route path="/teacher/textbook/:id" element={<TextbookDetail />} />
      <Route path="/teacher/reader/:textbookId" element={<StudentReader />} />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
