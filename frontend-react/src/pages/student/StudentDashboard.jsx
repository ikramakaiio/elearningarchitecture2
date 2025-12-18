import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { courseApi, inscriptionApi } from '../../services/api';
import { Link } from 'react-router-dom';
import './StudentDashboard.css';

const StudentDashboard = () => {
    const { user } = useAuth();
    const [enrolledCourses, setEnrolledCourses] = useState([]);
    const [availableCourses, setAvailableCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalEnrolled: 0,
        inProgress: 0,
        completed: 0,
    });

    useEffect(() => {
        fetchDashboardData();
    }, [user]);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);

            // Fetch enrolled courses
            const inscriptionsRes = await inscriptionApi.getByStudent(user.id);
            const enrollments = inscriptionsRes.data;

            // Fetch course details for each enrollment
            const coursesWithProgress = await Promise.all(
                enrollments.map(async (enrollment) => {
                    const courseRes = await courseApi.getById(enrollment.coursId);
                    return {
                        ...courseRes.data,
                        inscription: enrollment,
                    };
                })
            );

            setEnrolledCourses(coursesWithProgress);

            // Calculate stats
            const completed = enrollments.filter(e => e.progression >= 100).length;
            const inProgress = enrollments.filter(e => e.progression > 0 && e.progression < 100).length;

            setStats({
                totalEnrolled: enrollments.length,
                inProgress,
                completed,
            });

            // Fetch all available courses
            const allCoursesRes = await courseApi.getAll();
            const enrolledCourseIds = enrollments.map(e => e.coursId);
            const available = allCoursesRes.data.filter(
                course => !enrolledCourseIds.includes(course.id)
            );
            setAvailableCourses(available.slice(0, 3)); // Show only 3

        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <div className="dashboard-container">
            <div className="dashboard-header fade-in">
                <div>
                    <h1>Welcome back, {user.firstName}! 👋</h1>
                    <p className="text-muted">Continue your learning journey</p>
                </div>
            </div>

            <div className="stats-grid fade-in">
                <div className="stat-card">
                    <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)' }}>
                        📚
                    </div>
                    <div className="stat-content">
                        <h3>{stats.totalEnrolled}</h3>
                        <p>Total Courses</p>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' }}>
                        ⏳
                    </div>
                    <div className="stat-content">
                        <h3>{stats.inProgress}</h3>
                        <p>In Progress</p>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' }}>
                        ✅
                    </div>
                    <div className="stat-content">
                        <h3>{stats.completed}</h3>
                        <p>Completed</p>
                    </div>
                </div>
            </div>

            <div className="dashboard-section fade-in">
                <div className="section-header">
                    <h2>My Courses</h2>
                    <Link to="/student/my-courses" className="btn btn-outline btn-sm">
                        View All
                    </Link>
                </div>

                {enrolledCourses.length > 0 ? (
                    <div className="courses-grid">
                        {enrolledCourses.slice(0, 3).map((course) => (
                            <div key={course.id} className="course-card">
                                <div className="course-header">
                                    <h3>{course.titre}</h3>
                                    <span className="course-duration">{course.duree}h</span>
                                </div>
                                <p className="course-description">{course.description}</p>

                                <div className="progress-section">
                                    <div className="progress-header">
                                        <span>Progress</span>
                                        <span className="progress-percent">
                                            {course.inscription.progression}%
                                        </span>
                                    </div>
                                    <div className="progress-bar">
                                        <div
                                            className="progress-fill"
                                            style={{ width: `${course.inscription.progression}%` }}
                                        ></div>
                                    </div>
                                </div>

                                {course.inscription.note && (
                                    <div className="course-note">
                                        Grade: <strong>{course.inscription.note}/20</strong>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        <p>You haven't enrolled in any courses yet.</p>
                        <Link to="/student/courses" className="btn btn-primary">
                            Browse Courses
                        </Link>
                    </div>
                )}
            </div>

            {availableCourses.length > 0 && (
                <div className="dashboard-section fade-in">
                    <div className="section-header">
                        <h2>Recommended Courses</h2>
                        <Link to="/student/courses" className="btn btn-outline btn-sm">
                            Browse All
                        </Link>
                    </div>

                    <div className="courses-grid">
                        {availableCourses.map((course) => (
                            <div key={course.id} className="course-card">
                                <div className="course-header">
                                    <h3>{course.titre}</h3>
                                    <span className="course-duration">{course.duree}h</span>
                                </div>
                                <p className="course-description">{course.description}</p>
                                <Link
                                    to="/student/courses"
                                    className="btn btn-primary btn-sm"
                                >
                                    Enroll Now
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default StudentDashboard;
