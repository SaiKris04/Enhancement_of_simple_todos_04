import './index.css'

const TodoItem = props => {
  const {todoDetails, isGoingToDelete} = props
  const {id, title} = todoDetails

  const deleteKarna = () => {
    isGoingToDelete(id)
  }

  return (
    <li className="todo-list-item-card">
      <p className="todo-list-item-title">{title}</p>
      <button
        type="button"
        onClick={deleteKarna}
        className="todo-list-delete-button"
      >
        Delete
      </button>
    </li>
  )
}

export default TodoItem
