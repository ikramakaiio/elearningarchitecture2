import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { courseApi } from '../../services/api';
import '../student/StudentDashboard.css';

const CreateCourse = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    // Ajout du champ "niveau" avec une valeur par défaut
    const [formData, setFormData] = useState({
        titre: '',
        description: '',
        duree: '',
        videoUrl: '',
        niveau: 'Débutant', // Valeur par défaut pour éviter les erreurs
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const courseData = {
                ...formData,
                duree: parseFloat(formData.duree),
                professeurId: user.id,
            };

            await courseApi.create(courseData);
            navigate('/teacher/courses');
        } catch (err) {
            console.error('Error creating course:', err);
            setError(err.response?.data?.message || 'Failed to create course');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="dashboard-container">
            <div className="dashboard-header fade-in">
                <h1>Create New Course 📝</h1>
                <p className="text-muted">Add a new course to your curriculum</p>
            </div>

            <div className="form-container fade-in">
                <form onSubmit={handleSubmit} className="course-form">
                    <div className="form-group">
                        <label htmlFor="titre" className="form-label">Course Title *</label>
                        <input
                            type="text"
                            id="titre"
                            name="titre"
                            className="form-input"
                            placeholder="e.g., Introduction to React"
                            value={formData.titre}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="description" className="form-label">Description *</label>
                        <textarea
                            id="description"
                            name="description"
                            className="form-textarea"
                            placeholder="Describe what students will learn in this course..."
                            value={formData.description}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="duree" className="form-label">Duration (hours) *</label>
                        <input
                            type="number"
                            id="duree"
                            name="duree"
                            className="form-input"
                            placeholder="e.g., 10"
                            min="0.5"
                            step="0.5"
                            value={formData.duree}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Nouveau champ : Niveau du cours */}
                    <div className="form-group">
                        <label htmlFor="niveau" className="form-label">Niveau du cours *</label>
                        <select
                            id="niveau"
                            name="niveau"
                            className="form-input"
                            value={formData.niveau}
                            onChange={handleChange}
                            required
                        >
                            <option value="Débutant">Débutant</option>
                            <option value="Intermédiaire">Intermédiaire</option>
                            <option value="Avancé">Avancé</option>
                        </select>
                        <small className="form-hint">Sélectionnez le niveau adapté à votre cours</small>
                    </div>

                    <div className="form-group">
                        <label htmlFor="videoUrl" className="form-label">
                            YouTube Video URL (optional)
                        </label>
                        <input
                            type="url"
                            id="videoUrl"
                            name="videoUrl"
                            className="form-input"
                            placeholder="https://www.youtube.com/watch?v=..."
                            value={formData.videoUrl}
                            onChange={handleChange}
                        />
                        <small className="form-hint">
                            Add a YouTube video to enhance your course content
                        </small>
                    </div>

                    {error && <div className="alert alert-error">{error}</div>}

                    <div className="form-actions">
                        <button
                            type="button"
                            className="btn btn-outline"
                            onClick={() => navigate('/teacher/courses')}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={loading}
                        >
                            {loading ? 'Creating...' : 'Create Course'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateCourse;