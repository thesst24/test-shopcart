import Container from "@/components/Container";
import { Button } from "@/components/ui/button";

export default function Page(){
  return(
    <Container className="bg-shop_light_pink">
      <h3 className="text-xl font-semibold">Home</h3>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius esse dicta provident, 
        vero minima aliquid. Aliquam atque tempora, sunt nihil, libero totam alias corrupti eveniet 
        obcaecati voluptatibus quos dicta reiciendis fuga magnam, saepe consequatur ex at reprehenderit 
        praesentium harum iste veritatis voluptates? Necessitatibus voluptatum nobis veritatis soluta sapiente 
        nesciunt maiores?</p>
      <Button size="lg">Check out</Button>
    </Container>
  )
}