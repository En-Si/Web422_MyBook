import useSWR from 'swr';
import { Card, Button } from 'react-bootstrap';
import Link from 'next/link';
import Error from 'next/error';

export default function BookCard({ workId }) {

  const { data, error } = useSWR(`https://openlibrary.org/works/${workId}.json`);

  if (error || !data) return <Error statusCode={404} />;

  return (
    <Card>
      <Card.Img
        variant="top"
        src={data.covers ? `https://covers.openlibrary.org/b/id/${data.covers[0]}-M.jpg` : "https://placehold.co/400x600?text=Cover+Not+Available"}
        alt="Cover Image"
        className="img-fluid w-100"
        onError={(event) => {
          event.target.onerror = null;
          event.target.src = "https://placehold.co/400x600?text=Cover+Not+Available";
        }}
      />
      <Card.Body>
        <Card.Title>{data.title || ""}</Card.Title>
        <Card.Text>{data.first_publish_date || "N/A"}</Card.Text>
        <Link href={`/works/${workId}`} passHref>
          <Button variant="primary">View Details</Button>
        </Link>
      </Card.Body>
    </Card>
  );
}