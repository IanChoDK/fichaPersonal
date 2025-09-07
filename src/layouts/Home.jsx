import { useNavigate } from "react-router-dom";
import { Button } from "primereact/button";

const Home = () => {
    const navigate = useNavigate()

    return(
    <div>
        <Button label="Registrarse" onClick={()=> navigate('/tarjeta')}/>
        <Button label="Ir a personas registradas" onClick={() => navigate("/personas")}/>
    </div>
    )
}

export default Home