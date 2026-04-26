import { deleteItem } from '../api';

export default function ItemList({ items, onItemDeleted }) {
  const handleDelete = async (id) => {
    await deleteItem(id);
    onItemDeleted();
  };

  return (
    <div>
      <h2>Items</h2>
      {items.length === 0 && <p>No items found.</p>}
      {items.map((item) => (
        <div key={item._id} style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10px', borderRadius: '5px' }}>
          <strong>{item.name}</strong>
          <p>{item.description}</p>
          <p>Price: {item.price}</p>

          <button onClick={() => handleDelete(item._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
