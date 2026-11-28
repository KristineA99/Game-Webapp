import { Link } from 'react-router-dom';
import './AdminDashboard.css';

export default function AdminDashboardPage() {
  return (
    <div>
      <h1>Admin Dashboard</h1>
      <p>Manage the categories, questions, and quizzes used in Monster Munch.</p>

      <div className="row g-3">
        <div className="col-md-4">
          <div className="card h-100">
            <div className="card-body">
              <h2 className="h5">Categories</h2>
              <p>View and manage question categories.</p>
              <Link to="/admin/categories" className="btn btn-primary">
                Manage Categories
              </Link>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100">
            <div className="card-body">
              <h2 className="h5">Questions</h2>
              <p>View and manage quiz questions.</p>
              <Link to="/admin/questions" className="btn btn-primary">
                Manage Questions
              </Link>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100">
            <div className="card-body">
              <h2 className="h5">Quizzes</h2>
              <p>View and manage quizzes and their selected questions.</p>
              <Link to="/admin/quizzes" className="btn btn-primary">
                Manage Quizzes
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}