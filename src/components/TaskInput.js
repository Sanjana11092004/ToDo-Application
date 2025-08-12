import { useState } from 'react';

function TaskInput({ addTask }) {
  const [value, setValue] = useState('');
  const [priority, setPriority] = useState('Normal');
  const [deadline, setDeadline] = useState('');

  return (
    <form
      onSubmit={e => {
        e.preventDefault();
        if (value.trim()) {
          addTask(value, priority, deadline);
          setValue('');
          setPriority('Normal');
          setDeadline('');
        }
      }}
      className="task-input-form"
      autoComplete="off"
    >
      <input
        type="text"
        placeholder="Add a new task..."
        value={value}
        onChange={e => setValue(e.target.value)}
        required
      />
      <select value={priority} onChange={e => setPriority(e.target.value)}>
        <option value="Low">Low</option>
        <option value="Normal">Normal</option>
        <option value="High">High</option>
      </select>
      {/* Deadline optional */}
      <input
        type="date"
        value={deadline}
        onChange={e => setDeadline(e.target.value)}
        min={new Date().toISOString().split('T')[0]}
      />
      <button type="submit">Add</button>
    </form>
  );
}
export default TaskInput;
