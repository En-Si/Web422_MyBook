// import { Card } from 'react-bootstrap';

// export default function PageHeader({ text }) {
//   return (
//     <>
//       <Card className="bg-light">
//         <Card.Body>
//           <strong>{text}</strong>
//         </Card.Body>
//       </Card>
//       <br />
//     </>
//   );
// }

export default function PageHeader({ text, subtext }) {
  return (
    <div className="bg-light p-5 rounded-lg mb-4">
      <h1 className="display-4">{text}</h1>
      {subtext && <p className="lead">{subtext}</p>}
      <hr className="my-4" />
    </div>
  );
}