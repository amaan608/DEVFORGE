export default async function UserPage({ params }) {
  const { id } = await params;

  return (
    <div>
      <h1>Hello this is User Page</h1>
      <p>Viewing user ID: {id}</p>
    </div>
  );
}
