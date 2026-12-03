import { useState } from 'react';
import TaskManagementForm from '../components/TaskManagementForm.jsx';
import TaskList from '../components/hooks/TaskList.jsx';

const initialFormData = {
  title: '',
  description: '',
  status: 'pending',
  priority: 'medium',
};

function Task() {
  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState(initialFormData);
  const [editingId, setEditingId] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();
    const task = { ...formData, _id: editingId || String(Date.now()) };
    setTasks((currentTasks) => (
      editingId
        ? currentTasks.map((currentTask) => currentTask._id === editingId ? task : currentTask)
        : [...currentTasks, task]
    ));
    setFormData(initialFormData);
    setEditingId(null);
  }

  function handleEdit(task) {
    setFormData({
      title: task.title,
      description: task.description || '',
      status: task.status || 'pending',
      priority: task.priority || 'medium',
    });
    setEditingId(task._id);
  }

  function handleDelete(id) {
    setTasks((currentTasks) => currentTasks.filter((task) => task._id !== id));
  }

  function cancelEditing() {
    setFormData(initialFormData);
    setEditingId(null);
  }

  return (
    <main className="task-management-page">
      <h1>Task management</h1>
      <section className="task-management-panel">
        <h2>{editingId ? 'Edit Task' : 'Create Task'}</h2>
        <TaskManagementForm
          formData={formData}
          setFormData={setFormData}
          onSubmit={handleSubmit}
          editing={Boolean(editingId)}
        />
        {editingId && (
          <button className="button button-quiet" onClick={cancelEditing} type="button">
            Cancel editing
          </button>
        )}
      </section>
      <section className="task-management-list">
        <h2>All Task:{tasks.length}</h2>
        <TaskList tasks={tasks} onEdit={handleEdit} onDelete={handleDelete} />
      </section>
    </main>
  );
}

export default Task;
