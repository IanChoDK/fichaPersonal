import { useEffect, useState } from "react"
import { Card } from "primereact/card"
import { DataTable } from "primereact/datatable"
import { Column } from "primereact/column"

const Personas = () =>{
    const [personas, setPersonas] = useState([])

    useEffect(() => {
        const data = JSON.parse(localStorage.getItem("personas") || "[]")
        setPersonas(data)
    }, [])

    return (
        <div className="p-4 flex justify-content-center">
            <Card title="Personas">
                {personas.length === 0 ? (
                    <p>No hay personas registradas.</p>
                ) : (
                    <DataTable value={personas}>
                        <Column field="nombre" header="Nombre" />
                        <Column field="email" header="Email" />
                        <Column field="color" header="Color" />
                        <Column field="createdAt" header="Fecha de registro" />
                    </DataTable>
                )}
            </Card>
        </div>
    )
}

export default Personas