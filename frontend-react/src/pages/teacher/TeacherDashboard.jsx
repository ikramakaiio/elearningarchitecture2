import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { courseApi, inscriptionApi } from '../../services/api';
import { Link } from 'react-router-dom';
import '../student/StudentDashboard.css';

const TeacherDashboard = () => {
    const { user } = useAuth();
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalCourses: 0,
        totalStudents: 0,
        avgEnrollment: 0,
    });

    useEffect(() => {
        fetchDashboardData();
    }, [user]);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);

            // Fetch teacher's courses
            const coursesRes = await courseApi.getByProfesseur(user.id);
            const teacherCourses = coursesRes.data;
            setCourses(teacherCourses);

            // Fetch enrollment counts for each course
            let totalStudents = 0;
            const coursesWithEnrollments = await Promise.all(
                teacherCourses.map(async (course) => {
                    try {
                        const countRes = await inscriptionApi.getEnrollmentCount(course.id);
                        const count = countRes.data;
                        totalStudents += count;
                        return { ...course, enrollmentCount: count };
                    } catch (error) {
                        return { ...course, enrollmentCount: 0 };
                    }
                })
            );

            setCourses(coursesWithEnrollments);

            setStats({
                totalCourses: teacherCourses.length,
                totalStudents,
                avgEnrollment: teacherCourses.length > 0
                    ? Math.round(totalStudents / teacherCourses.length)
                    : 0,
            });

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
                    <h1>Welcome, Professor {user.firstName}! 👨‍🏫</h1>
                    <p className="text-muted">Manage your courses and students</p>
                </div>
                <Link to="/teacher/create-course" className="btn btn-primary">
                    + Create New Course
                </Link>
            </div>

            <div className="stats-grid fade-in">
                <div className="stat-card">
                    <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)' }}>
                        📚
                    </div>
                    <div className="stat-content">
                        <h3>{stats.totalCourses}</h3>
                        <p>Total Courses</p>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)' }}>
                        👥
                    </div>
                    <div className="stat-content">
                        <h3>{stats.totalStudents}</h3>
                        <p>Total Students</p>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)' }}>
                        📊
                    </div>
                    <div className="stat-content">
                        <h3>{stats.avgEnrollment}</h3>
                        <p>Avg. Enrollment</p>
                    </div>
                </div>
            </div>

            <div className="dashboard-section fade-in">
                <div className="section-header">
                    <h2>My Courses</h2>
                    <Link to="/teacher/courses" className="btn btn-outline btn-sm">
                        Manage All
                    </Link>
                </div>

                {courses.length > 0 ? (
                    <div className="courses-grid">
                        {courses.map((course) => (
                            <div key={course.id} className="course-card">
                                <div className="course-header">
                                    <h3>{course.titre}</h3>
                                    <span className="course-duration">{course.duree}h</span>
                                </div>

                                <p className="course-description">{course.description}</p>

                                {course.videoUrl && (
                                    <div className="course-video">
                                        <span className="video-badge">📹 Video included</span>
                                    </div>
                                )}

                                <div className="course-stats">
                                    <div className="stat-item">
                                        <span className="stat-label">Enrolled Students:</span>
                                        <span className="stat-value">{course.enrollmentCount || 0}</span>
                                    </div>
                                </div>

                                <div className="course-footer">
                                    <Link
                                        to={`/teacher/courses`}
                                        className="btn btn-outline btn-sm"
                                    >
                                        Manage
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        <p>You haven't created any courses yet.</p>
                        <Link to="/teacher/create-course" className="btn btn-primary">
                            Create Your First Course
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TeacherDashboard;
