import { useParams } from 'react-router-dom';

export default function CatDetail() {
  const { id } = useParams();
  return <h1>Cat detail for {id} — coming soon</h1>;
}
