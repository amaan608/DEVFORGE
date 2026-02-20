export default function UserPage({ params }) {
  return (
    <div>
      <h1>Hello this is User Page</h1>
      <p>Viewing user ID: {params.id}</p>
    </div>
  );
}
