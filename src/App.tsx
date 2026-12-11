import { useState, useEffect } from 'react'
import type { TravelItem } from './types'

const STORAGE_KEY = 'travel-planner-items'

function App() {
  const [items, setItems] = useState<TravelItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  })

  const [title, setTitle] = useState('')
  const [date, setDate] = useState('')
  const [place, setPlace] = useState('')
  const [note, setNote] = useState('')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const addItem = () => {
    if (!title.trim() || !date) return
    const newItem: TravelItem = {
      id: crypto.randomUUID(),
      title: title.trim(),
      date,
      place: place.trim(),
      note: note.trim(),
      completed: false,
    }
    setItems([...items, newItem])
    setTitle('')
    setDate('')
    setPlace('')
    setNote('')
  }

  const toggleComplete = (id: string) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    ))
  }

  const deleteItem = (id: string) => {
    setItems(items.filter(item => item.id !== id))
  }

  const sortedItems = [...items].sort((a, b) => a.date.localeCompare(b.date))
  const completedCount = items.filter(i => i.completed).length

  return (
    <div className="container">
      <h1>Планировщик путешествий</h1>
      <div className="summary">
        Всего пунктов: {items.length} | Выполнено: {completedCount}
      </div>

      <div className="form">
        <h2>Добавить пункт маршрута</h2>
        <input
          placeholder="Название (например, Посетить музей)"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
        />
        <input
          placeholder="Место (город, адрес)"
          value={place}
          onChange={e => setPlace(e.target.value)}
        />
        <input
          placeholder="Заметка (необязательно)"
          value={note}
          onChange={e => setNote(e.target.value)}
        />
        <button onClick={addItem}>Добавить</button>
      </div>

      <ul className="list">
        {sortedItems.map(item => (
          <li key={item.id} className={item.completed ? 'completed' : ''}>
            <label>
              <input
                type="checkbox"
                checked={item.completed}
                onChange={() => toggleComplete(item.id)}
              />
              <div className="item-content">
                <strong>{item.title}</strong>
                <span className="date">{item.date}</span>
                {item.place && <span className="place">{item.place}</span>}
                {item.note && <span className="note">{item.note}</span>}
              </div>
            </label>
            <button className="delete" onClick={() => deleteItem(item.id)}>
              Удалить
            </button>
          </li>
        ))}
      </ul>

      {items.length === 0 && (
        <p className="empty">Пока нет пунктов. Добавьте первый!</p>
      )}
    </div>
  )
}

export default App
