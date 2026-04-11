import { Container, Row, Col, Button } from 'react-bootstrap';
import { useState, useEffect } from 'react';
import { useAtom } from 'jotai';
import { favouritesAtom } from '@/store';
import { addToFavourites, removeFromFavourites } from '@/lib/userData';

export default function BookDetails({ book, workId, showFavouriteBtn = true }) {

  const [favouritesList, setFavouritesList] = useAtom(favouritesAtom);
  
  const [showAdded, setShowAdded] = useState(false);

  useEffect(() => {
    setShowAdded(favouritesList?.includes(workId));
  }, [favouritesList, workId]);

  async function favouritesClicked() {
    if (showAdded) {
      setFavouritesList(await removeFromFavourites(workId));
    } else {
      setFavouritesList(await addToFavourites(workId));
    }
  }
    if (!book) return null;

    return (
     <Container>
        <Row>
         <Col lg={4}>
          <img
            src={book.covers ? `https://covers.openlibrary.org/b/id/${book.covers[0]}-L.jpg` : "https://placehold.co/400x600?text=Cover+Not+Available"}
            alt="Cover Image"
            className="img-fluid w-100"
            onError={(event) => {
              event.target.onerror = null;
              event.target.src = "https://placehold.co/400x600?text=Cover+Not+Available";
            }}
          />
          <br /><br />
        </Col>

        <Col lg={8}>
            <h3>{book.title}</h3> 
          
            {book.description && (
                <p>
                 {typeof book.description === "string" ? book.description : book.description.value}
                </p>
            )}
             <br />

            {book.subject_people && (
             <>
                  <h5>Characters</h5>
                  <p>{book.subject_people.join(', ')}</p>
                  <br />
             </>
             )}

          {book.subject_places && (
            <>
              <h5>Settings</h5>
              <p>{book.subject_places.join(', ')}</p>
              <br />
            </>
          )}

          {showFavouriteBtn && (
            <Button 
            variant={showAdded ? "primary" : "outline-primary"} 
            onClick={favouritesClicked}
            >
              {showAdded ? "+ Favourite (added)" : "+ Favourite"} 
            </Button>
          )}
        </Col>
      </Row>
    </Container>
  );
}