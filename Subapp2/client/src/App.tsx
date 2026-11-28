import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Container from 'react-bootstrap/Container';
import HomePage from './home/HomePage';
import QuestionListPage from './questions/QuestionListPage';
import QuestionCreatePage from './questions/QuestionCreatePage';
import QuestionUpdatePage from './questions/QuestionUpdatePage';
import NavMenu from './shared/NavMenu';
import AuthProvider from './auth/AuthProvider';
import LoginPage from './auth/LoginPage';
import AdminRoute from './auth/AdminRoute';
import AdminDashboardPage from './admin/AdminDashboardPage';
import RegisterPage from './auth/RegisterPage';
import CategoryListPage from './categories/CategoryListPage';
import CategoryCreatePage from './categories/CategoryCreatePage';
import CategoryEditPage from './categories/CategoryEditPage';
import CategoryDeletePage from './categories/CategoryDeletePage';
import QuizListPage from './quizzes/QuizListPage';
import QuizCreatePage from './quizzes/QuizCreatePage';
import QuizEditPage from './quizzes/QuizEditPage';
import QuizDeletePage from './quizzes/QuizDeletePage';
import QuizSelectionPage from './gameplay/QuizSelectionPage';
import { useParams } from 'react-router-dom'; // Reads the selected quiz
import GamePage from './gameplay/GamePage';

// Holds the cache for all data fetched with useQuery
const queryClient = new QueryClient();

function GameRoute() {
  const { quizId } = useParams();

  // A different quiz gets fresh question position, answers and result state.
  return <GamePage key={quizId} />;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router>
          <NavMenu />
          <Container as="main" role="main" className="pb-3">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/play" element={<QuizSelectionPage />} />
              <Route path="/play/:quizId" element={<GameRoute />} />
              {/* All routes nested here require a confirmed Admin account. */}
              {/* The dashboard and its management pages share the Admin guard. */}
              <Route path="/admin" element={<AdminRoute />}>
                <Route index element={<AdminDashboardPage />} />
                <Route path="questions" element={<QuestionListPage />} />
                <Route path="categories" element={<CategoryListPage />} />
                <Route path="categories/create" element={<CategoryCreatePage />} />
                <Route path="categories/edit/:id" element={<CategoryEditPage />} />
                <Route path="categories/delete/:id" element={<CategoryDeletePage />} />
                <Route path="questions/create" element={<QuestionCreatePage />} />
                <Route path="questions/update/:questionId" element={<QuestionUpdatePage />} />
                <Route path="quizzes" element={<QuizListPage />} />
                <Route path="quizzes/create" element={<QuizCreatePage />} />
                <Route path="quizzes/edit/:id" element={<QuizEditPage />} />
                <Route path="quizzes/delete/:id" element={<QuizDeletePage />} />
              </Route>
              {/* Any unknown URL redirects to the home page */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Container>
        </Router>
      </AuthProvider>
    </QueryClientProvider>
  );
}