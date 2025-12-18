import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { courseApi, inscriptionApi, studentApi } from '../../services/api';
import '../student/StudentDashboard.css';

const MyCourses = () => {
    const { user } = useAuth();
    const [enrolledCourses, setEnrolledCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [downloading, setDownloading] = useState(null);
    const [completing, setCompleting] = useState(null); // pour le bouton en cours
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        if (user?.id) {
            fetchEnrolledCourses();
        }
    }, [user]);

    const fetchEnrolledCourses = async () => {
        try {
            setLoading(true);
            const res = await inscriptionApi.getByStudent(user.id);
            const enrollments = res.data || [];

            const courses = [];
            for (const enrollment of enrollments) {
                try {
                    const courseRes = await courseApi.getById(enrollment.coursId);
                    courses.push({
                        ...courseRes.data,
                        inscription: enrollment,
                    });
                } catch (err) {
                    if (err.response?.status === 404) {
                        console.warn(`Cours ${enrollment.coursId} supprimé, ignoré`);
                    }
                }
            }
            setEnrolledCourses(courses);
        } catch (error) {
            setMessage({ type: 'error', text: 'Impossible de charger les cours' });
        } finally {
            setLoading(false);
        }
    };

    // Bouton "Mark as Completed" → met à 100%
    const handleMarkAsCompleted = async (inscriptionId) => {
        setCompleting(inscriptionId);
        try {
            await inscriptionApi.updateProgression(inscriptionId, 100.0);
            setMessage({ type: 'success', text: 'Cours terminé avec succès ! Certificat disponible.' });
            setTimeout(() => setMessage({ type: '', text: '' }), 4000);
            fetchEnrolledCourses(); // recharge pour voir le bouton certificat
        } catch (err) {
            setMessage({ type: 'error', text: 'Erreur lors de la validation du cours' });
        } finally {
            setCompleting(null);
        }
    };

    const handleDownloadCertificate = async (courseId, courseTitle) => {
        try {
            setDownloading(courseId);
            const response = await studentApi.downloadCertificate(user.id, courseId);
            const blob = new Blob([response.data], { type: 'application/pdf' });
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `Certificate_${courseTitle.replace(/\s+/g, '_')}.pdf`;
            link.click();
            window.URL.revokeObjectURL(url);
            setMessage({ type: 'success', text: 'Certificat téléchargé !' });
            setTimeout(() => setMessage({ type: '', text: '' }), 4000);
        } catch (error) {
            setMessage({ type: 'error', text: 'Échec du téléchargement du certificat' });
        } finally {
            setDownloading(null);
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
                <h1>My Courses 📖</h1>
                <p className="text-muted">Track your progress and download certificates</p>
            </div>

            {message.text && (
                <div className={`alert alert-${message.type} fade-in`}>
                    {message.text}
                </div>
            )}

            {enrolledCourses.length === 0 ? (
                <div className="empty-state fade-in">
                    <p>You haven't enrolled in any courses yet.</p>
                    <a href="/student/courses" className="btn btn-primary">Browse Courses</a>
                </div>
            ) : (
                <div className="courses-grid fade-in">
                    {enrolledCourses.map((course) => (
                        <div key={course.id} className="course-card">
                            <div className="course-header">
                                <h3>{course.titre}</h3>
                                <span className="course-duration">{course.duree}h</span>
                            </div>

                            <p className="course-description">{course.description || 'Aucune description'}</p>

                            {course.videoUrl && (
                                <div className="course-video-link">
                                    <a href={course.videoUrl} target="_blank" rel="noopener noreferrer" className="video-link">
                                        📹 Watch Video
                                    </a>
                                </div>
                            )}

                            <div className="progress-section">
                                <div className="progress-header">
                                    <span>Progress</span>
                                    <span className="progress-percent">{course.inscription.progression || 0}%</span>
                                </div>
                                <div className="progress-bar">
                                    <div className="progress-fill" style={{ width: `${course.inscription.progression || 0}%` }}></div>
                                </div>
                            </div>

                            <div className="course-footer">
                                {course.inscription.progression >= 100 ? (
                                    <button
                                        className="btn btn-success btn-sm"
                                        onClick={() => handleDownloadCertificate(course.id, course.titre)}
                                        disabled={downloading === course.id}
                                    >
                                        {downloading === course.id ? 'Téléchargement...' : '📄 Download Certificate'}
                                    </button>
                                ) : (
                                    <button
                                        className="btn btn-primary btn-sm"
                                        onClick={() => handleMarkAsCompleted(course.inscription.id)}
                                        disabled={completing === course.inscription.id}
                                    >
                                        {completing === course.inscription.id ? 'Enregistrement...' : 'Mark as Completed'}
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyCourses;