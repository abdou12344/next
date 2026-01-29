'use client'
import Link from 'next/link';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
const CardMovies=({el})=>{
    return(
        <div>
  <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={el.posterURL} />
      <Card.Body>
       <Link href={`/movies/${el.categorie}/${el.id}`}><Card.Title>{el.title}</Card.Title></Link> 
        <Card.Text>
         {el.description}
        </Card.Text>
        <Button variant="primary">Edit</Button>
      </Card.Body>
    </Card>
        </div>
    )
}
export default CardMovies