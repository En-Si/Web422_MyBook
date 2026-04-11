import useSWR from 'swr';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Pagination, Table } from 'react-bootstrap';
import PageHeader from '@/components/PageHeader';

export default function Books() {

  const [page, setPage] = useState(1);
  const [pageData, setPageData] = useState([]);
  const router = useRouter();
  //const author = 'Terry Pratchett';

  let queryString = { ...router.query };
  let qParts = [];

  Object.entries(queryString).forEach(([key, value]) => {
    qParts.push(`${key}:${value}`);
  });

  if (qParts.length > 0) {
    queryString = qParts.join(' AND '); 
  }

 const { data, error } = useSWR(`https://openlibrary.org/search.json?q=${encodeURIComponent(queryString)}&page=${page}&limit=10`);

  useEffect(() => {
    if (data) {
      setPageData(data.docs); 
    }
  }, [data]);

  const subtext = Object.entries(router.query).map(([key, value]) => `${key}: ${value}`).join(', ');


  // const previous = () => {
  //   if (page > 1) setPage(prev => prev - 1);
  // };
  // const next = () => {
  //   setPage(prev => prev + 1);
  // };



  return (
    <>
      <PageHeader text="Search Results" subtext={subtext} />
      
      <Table striped hover className="table-hover">
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Year</th>
            <th>Edition Count</th>
          </tr>
        </thead>
        <tbody>
          {pageData.map((book) => (
            <tr 
              key={book.key} 
              onClick={() => router.push(`/works/${book.key.split('/').pop()}`)}
              style={{ cursor: 'pointer' }}
            >
              <td>{book.title}</td>
              <td>{book.author_name ? book.author_name.join(', ') : "N/A"}</td>
              <td>{book.first_publish_year || "N/A"}</td> 
              <td>{typeof book.edition_count === "number" ? book.edition_count : "N/A"}</td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Pagination>
        <Pagination.Prev onClick={() => setPage(p => Math.max(1, p - 1))} />
        <Pagination.Item active>{page}</Pagination.Item>
        <Pagination.Next onClick={() => setPage(p => p + 1)} />
      </Pagination>
    </>
  );
}
