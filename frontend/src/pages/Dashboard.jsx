import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import taskService from '../services/taskService';
import authService from '../services/authService';


function Dashboard() {
    const navigate = useNavigate();
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState('');
    const [user, setUser] = useState(null);

    const [isEditing, setIsEditing] = useState(false);
    const [currentTaskId, setCurrentTaskId] = useState(null);

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem('user'));

        if (!storedUser) {
            navigate('/login');
        } else {
            setUser(storedUser);
            fetchTasks(storedUser.token);
        }
    }, [navigate]);

    const fetchTasks = async (token) => {
        try {
            const fetchedTasks = await taskService.getTasks(token);
            setTasks(fetchedTasks);
        } catch (error) {
            console.error(error);
        }
    };

    const onLogout = () => {
        authService.logout();
        navigate('/login');
    };

    const onSubmit = async (e) => {
        e.preventDefault();

        try {
            if (isEditing) {
                await taskService.updateTask(currentTaskId, { title }, user.token);
                setIsEditing(false);
                setCurrentTaskId(null);
            } else {
                await taskService.createTask({ title }, user.token);
            }
            setTitle('');
            fetchTasks(user.token);
        } catch (error) {
            console.error(error);
        }
    };

    const onDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            try {
                await taskService.deleteTask(id, user.token);
                fetchTasks(user.token);
            } catch (error) {
                console.error(error);
            }
        }
    };

    const onEdit = (task) => {
        setIsEditing(true);
        setCurrentTaskId(task._id);
        setTitle(task.title);
    };

    return (
        <>
            <section className='heading'>
                <h1>Welcome, {user && user.username}</h1>
                <p>Manage your tasks efficiently</p>
            </section>

            <section className='form'>
                <form onSubmit={onSubmit}>
                    <div className='form-group'>
                        <label htmlFor='text'>{isEditing ? 'Edit Task' : 'New Task'}</label>
                        <input
                            type='text'
                            name='text'
                            id='text'
                            value={title}
                            placeholder='What needs to be done?'
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>
                    <div className='form-group'>
                        <button className='btn btn-block' type='submit'>
                            {isEditing ? 'Update Task' : 'Add Task'}
                        </button>
                        {isEditing && (
                            <button
                                type='button'
                                className='btn btn-block btn-reverse'
                                onClick={() => {
                                    setIsEditing(false);
                                    setTitle('');
                                    setCurrentTaskId(null);
                                }}
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            </section>

            <section className='content'>
                {tasks.length > 0 ? (
                    <div className='tasks'>
                        {tasks.map((task) => (
                            <div key={task._id} className='task'>
                                <h3>
                                    {task.title}
                                    <div>
                                        <button
                                            onClick={() => onEdit(task)}
                                            style={{
                                                marginRight: '10px',
                                                background: 'none',
                                                border: 'none',
                                                cursor: 'pointer',
                                                color: 'var(--primary-color)',
                                            }}
                                        >
                                            Edit
                                        </button>
                                        <button onClick={() => onDelete(task._id)} className='close'>
                                            &times;
                                        </button>
                                    </div>
                                </h3>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div style={{ textAlign: 'center', marginTop: '50px', color: 'var(--text-secondary)' }}>
                        <h3>No tasks yet</h3>
                        <p>Create a new task to get started</p>
                    </div>
                )}
            </section>
        </>
    );
}

export default Dashboard;
