import {Component} from 'react'
import {v4 as uuidv4} from 'uuid' // standard import

import TodoItem from '../TodoItem'
import './index.css'

const initialTodosList = [
  {id: 1, title: 'Book the ticket for today evening'},
  {id: 2, title: 'Rent the movie for tomorrow movie night'},
  {id: 3, title: 'Confirm the slot for the yoga session tomorrow morning'},
  {id: 4, title: 'Drop the parcel at Bloomingdale'},
  {id: 5, title: 'Order fruits on Big Basket'},
  {id: 6, title: 'Fix the production issue'},
  {id: 7, title: 'Confirm my slot for Saturday Night'},
  {id: 8, title: 'Get essentials for Sunday car wash'},
]

class SimpleTodos extends Component {
  state = {
    todosList: initialTodosList,
    titleInput: '',
  }

  // Render the input field + Add button
  renderTodoInputField = () => {
    const {titleInput} = this.state

    const onChangeHandler = event => {
      this.setState({titleInput: event.target.value})
    }

    const onAddTodo = () => {
      if (titleInput.trim() === '') return // ignore empty input

      this.setState(prevState => ({
        todosList: [
          ...prevState.todosList,
          {id: uuidv4(), title: titleInput.trim()},
        ],
        titleInput: '',
      }))
    }

    return (
      <div className="title-input-container">
        <input
          type="text"
          value={titleInput}
          onChange={onChangeHandler}
          placeholder="Enter todo"
        />
        <button className="add-btn" type="button" onClick={onAddTodo}>
          Add
        </button>
      </div>
    )
  }

  // Delete a todo by id
  deleteTodo = id => {
    const {todosList} = this.state
    const updatedTodosList = todosList.filter(todo => todo.id !== id)
    this.setState({todosList: updatedTodosList})
  }

  // Save updated todo (for edit functionality)
  saveTodo = updatedTask => {
    this.setState(prevState => ({
      todosList: prevState.todosList.map(todo =>
        todo.id === updatedTask.id ? updatedTask : todo,
      ),
    }))
  }

  render() {
    const {todosList} = this.state

    return (
      <div className="app-container">
        <div className="simple-todos-container">
          <h1 className="heading">Simple Todos</h1>
          {this.renderTodoInputField()}
          <ul className="todos-list">
            {todosList.map(todo => (
              <TodoItem
                key={todo.id}
                todoDetails={todo}
                deleteTodo={this.deleteTodo}
                saveTodo={this.saveTodo}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default SimpleTodos
