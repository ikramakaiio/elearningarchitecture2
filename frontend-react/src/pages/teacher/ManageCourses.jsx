import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { courseApi, inscriptionApi } from '../../services/api';
import '../student/StudentDashboard.css';

const ManageCourses = () => {
    const { user } = useAuth();
    const [courses, setCourses] = useState([]);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [enrolledStudents, setEnrolledStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingCourse, setEditingCourse] = useState(null);
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        fetchCourses();
    }, [user]);

    const fetchCourses = async () => {
        try {
            setLoading(true);
            const coursesRes = await courseApi.getByProfesseur(user.id);

            // Fetch enrollment counts
            const coursesWithCounts = await Promise.all(
                coursesRes.data.map(async (course) => {
                    try {
                        const countRes = await inscriptionApi.getEnrollmentCount(course.id);
                        return { ...course, enrollmentCount: countRes.data };
                    } catch (error) {
                        return { ...course, enrollmentCount: 0 };
                    }
                })
            );

            setCourses(coursesWithCounts);
        } catch (error) {
            console.error('Error fetching courses:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleViewStudents = async (course) => {
        try {
            setSelectedCourse(course);
            const inscriptionsRes = await inscriptionApi.getByCourse(course.id);
            setEnrolledStudents(inscriptionsRes.data);
        } catch (error) {
            console.error('Error fetching students:', error);
        }
    };

    const handleDelete = async (courseId) => {
        if (!window.confirm('Are you sure you want to delete this course?')) {
            return;
        }

        try {
            await courseApi.delete(courseId);
            setCourses(courses.filter(c => c.id !== courseId));
            setMessage({ type: 'success', text: 'Course deleted successfully' });
            setTimeout(() => setMessage({ type: '', text: '' }), 3000);
        } catch (error) {
            console.error('Error deleting course:', error);
            setMessage({ type: 'error', text: 'Failed to delete course' });
        }
    };

    const handleEdit = (course) => {
        setEditingCourse({ ...course });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            await courseApi.update(editingCourse.id, editingCourse);
            setCourses(courses.map(c => c.id === editingCourse.id ? editingCourse : c));
            setEditingCourse(null);
            setMessage({ type: 'success', text: 'Course updated successfully' });
            setTimeout(() => setMessage({ type: '', text: '' }), 3000);
        } catch (error) {
            console.error('Error updating course:', error);
            setMessage({ type: 'error', text: 'Failed to update course' });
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
                <h1>Manage Courses 📚</h1>
                <p className="text-muted">Edit, delete, and view enrolled students</p>
            </div>

            {message.text && (
                <div className={`alert alert-${message.type} fade-in`}>
                    {message.text}
                </div>
            )}

            {editingCourse && (
                <div className="modal-overlay" onClick={() => setEditingCourse(null)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <h2>Edit Course</h2>
                        <form onSubmit={handleUpdate}>
                            <div className="form-group">
                                <label className="form-label">Title</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={editingCourse.titre}
                                    onChange={(e) => setEditingCourse({ ...editingCourse, titre: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Description</label>
                                <textarea
                                    className="form-textarea"
                                    value={editingCourse.description}
                                    onChange={(e) => setEditingCourse({ ...editingCourse, description: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Duration (hours)</label>
                                <input
                                    type="number"
                                    className="form-input"
                                    value={editingCourse.duree}
                                    onChange={(e) => setEditingCourse({ ...editingCourse, duree: parseFloat(e.target.value) })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">YouTube URL</label>
                                <input
                                    type="url"
                                    className="form-input"
                                    value={editingCourse.videoUrl || ''}
                                    onChange={(e) => setEditingCourse({ ...editingCourse, videoUrl: e.target.value })}
                                />
                            </div>
                            <div className="form-actions">
                                <button type="button" className="btn btn-outline" onClick={() => setEditingCourse(null)}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    Save Changes
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {selectedCourse && (
                <div className="modal-overlay" onClick={() => setSelectedCourse(null)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <h2>Enrolled Students - {selectedCourse.titre}</h2>
                        {enrolledStudents.length > 0 ? (
                            <div className="students-list">
                                {enrolledStudents.map((enrollment) => (
                                    <div key={enrollment.id} className="student-item">
                                        <div>
                                            <strong>Student ID:</strong> {enrollment.etudiantId}
                                        </div>
                                        <div>
                                            <strong>Progress:</strong> {enrollment.progression}%
                                        </div>
                                        {enrollment.note && (
                                            <div>
                                                <strong>Grade:</strong> {enrollment.note}/20
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p>No students enrolled yet.</p>
                        )}
                        <button className="btn btn-outline" onClick={() => setSelectedCourse(null)}>
                            Close
                        </button>
                    </div>
                </div>
            )}

            <div className="courses-grid fade-in">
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
                                <span className="stat-label">Enrolled:</span>
                                <span className="stat-value">{course.enrollmentCount || 0} students</span>
                            </div>
                        </div>

                        <div className="course-actions">
                            <button
                                className="btn btn-outline btn-sm"
                                onClick={() => handleViewStudents(course)}
                            >
                                👥 View Students
                            </button>
                            <button
                                className="btn btn-primary btn-sm"
                                onClick={() => handleEdit(course)}
                            >
                                ✏️ Edit
                            </button>
                            <button
                                className="btn btn-danger btn-sm"
                                onClick={() => handleDelete(course.id)}
                            >
                                🗑️ Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {courses.length === 0 && (
                <div className="empty-state fade-in">
                    <p>You haven't created any courses yet.</p>
                </div>
            )}
        </div>
    );
};

export default ManageCourses;
