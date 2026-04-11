import Link from 'next/link';
import { Card } from 'react-bootstrap';
import BookDetails from '@/components/BookDetails';
import PageHeader from '@/components/PageHeader';

export async function getStaticProps() {
    const workId = "OL82563W";
    const res = await fetch(`https://openlibrary.org/works/${workId}.json`);
    const data = await res.json();

    return {
      props: {
       book: data,
       workId,
      },
     };
}

export default function About(props) {
    return (
    <>
         <PageHeader text="About the Developer – Avery" />

         <Card>
          <Card.Body>
            <Card.Text>
             Hi! My name is Avery. I’m a developer who loves building web
              applications and learning new technologies.
             </Card.Text>

            <Card.Text>
               One of my favourite books of all time is <strong>Harry Potter</strong>.
                It was my favourite novel when I was a child. I read the entire series
                in Chinese, and later I also bought and read the full original English
                version. This series not only shaped my love for reading, but also
                sparked my imagination growing up.
            </Card.Text>

            <BookDetails book={props.book} workId={props.workId} showFavouriteBtn={false} />

             <Card.Text className="mt-3">
              Learn more about books on{" "}
              <Link href="https://openlibrary.org/" target="_blank">
                Open Library
              </Link>.
             </Card.Text>
            </Card.Body>
         </Card>
     </>
     );
}