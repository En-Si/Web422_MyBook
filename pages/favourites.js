import { useAtom } from 'jotai';
import { favouritesAtom } from '@/store';
import { Row, Col } from 'react-bootstrap';
import PageHeader from '@/components/PageHeader';
import BookCard from '@/components/BookCard'; 

export default function Favourites() {
  const [favouritesList] = useAtom(favouritesAtom); 

  if (!favouritesList) return null;

  if (favouritesList.length > 0) { 
    return (
      <>
        <PageHeader text="Favourites" subtext="Your Favourite Books" /> 
        <Row className="gy-4"> 
        {favouritesList.map(id => {
            console.log("Current workId in Favourites:", id); 
            return (
                <Col lg={3} md={6} key={id}>
                <BookCard workId={id} />
                </Col>
            );
        })}
        </Row>
      </>
    );
  }


  return (
    <>
      <PageHeader text="Nothing Here" subtext="Add a book to get started" />
    </>
  );
}