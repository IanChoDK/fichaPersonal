import { useRef, useState, Fragment} from "react";
import { Card } from 'primereact/card'
import { InputText } from 'primereact/inputtext'
import { SelectButton } from 'primereact/selectbutton'
import { Checkbox } from 'primereact/checkbox'
import { Button } from 'primereact/button'
import { Toast } from 'primereact/toast'
import Swal from 'sweetalert2'

const opcionesColor = [
    {label: 'Rojo', value: 'red'},
    {label: 'Amarillo', value: 'yellow'},
    {label: 'Verde', value: 'green'},
]

const Tarjeta = () =>{
    const [nombre, setNombre] = useState("")
    const [email, setEmail] = useState("")
    const [color, setColor] = useState("")
    const [terminos, setTerminos] = useState(false)

    const toast = useRef(null)

    const nombreOK = nombre.trim().length > 0
    const emailOK = email.includes("@") && email.includes(".")
    const colorOK = !!color
    const terminosOK = terminos === true
    const formOK = nombreOK && emailOK && colorOK && terminosOK

    const guardarEnLocalStorage = (persona) =>{
        const existente = localStorage.getItem('personas')
        const lista = existente ? JSON.parse(existente):[]
        lista.push(persona)
        localStorage.setItem('personas', JSON.stringify(lista))
    }

    const confirmarFormulario = ()=>{
        Swal.fire({
            title: '¿Desea confirmar los cambios?',
            text:`Nombre: ${nombre || "Sin nombre"}  | Email: ${email || "Sin email"} |Color: ${color !== 'gray' ? opcionesColor.find((item)=>item.value === color)?.label : 'Gris'}`,
            icon: 'question',
            showCancelButton:true,
            confirmButtonText: 'Si, guardar',
            cancelButtonText: 'Cancelar'
        }).then((result)=>{
            if(result.isConfirmed){

                guardarEnLocalStorage({
                    nombre: nombre.trim(),
                    email: email.trim(),
                    color: color,
                    terminos: true,
                    createdAt: new Date()
                })

                toast.current?.show({
                    severity: 'success',
                    summary: 'Guardado',
                    detail:'Tarjeta de presentación guardada'
                })
            }
        })
    }

const limpiar = () => {
    setNombre("")
    setEmail("")
    setColor("")
    setTerminos(false)
}

    return(
        <Fragment>
            <Toast ref={toast}/>

            <Card title='Tarjeta de presentacion'>
                <div className="p-fluid" style={{display:'grid'}}>
                    <span className="p-float-label">
                        <InputText
                        id="nombre"
                        value={nombre}
                        onChange={(e)=>setNombre(e.target.value)}
                        />
                        <label htmlFor="nombre">Nombre</label>
                    </span>
                    {!nombreOK && <small className="p-error">El nombre es necesario.</small> }

                    <span className="p-float-label">
                        <InputText
                        id="email"
                        value={email}
                        onChange={(e)=>setEmail(e.target.value)}
                        />
                        <label htmlFor="email">Email</label>
                    </span>
                    {!emailOK && email.length > 0 && (<small className="p-error">El email es invalido.</small>)}

                <div>
                    <small>Color de fondo</small>
                    <SelectButton
                    value={color}
                    onChange={(e)=>setColor(e.value)}
                    options={opcionesColor}
                    />
                    {!colorOK && <small className="p-error">Selecciona un color.</small>}
                </div>

                <div className="field-checkbox">
                    <Checkbox
                        inputId="terminos"
                        checked={terminos}
                        onChange={(e)=>setTerminos(e.checked)}
                    />
                    <label htmlFor="terminos">Acepto los terminos.</label>
                </div>
                {!terminos && <small className="p-error">Para continuar, acepte los terminos.</small>}

                <div 
                style={{
                    backgroundColor: color,
                    borderRadius: 12,
                    padding: 16,
                }}
                >
                    <h2>Hola, soy {nombre || '________'}</h2>
                    <p>Email: {email || '________'}</p>
                    <p>Mi color favorito es {color !== 'gray' ? opcionesColor.find((item)=>item.value === color)?.label : 'Gris'}</p>
                </div>

                <div style={{display:'flex'}}>
                    <Button
                    label="Guardar"
                    icon='pi pi-check'
                    severity="success"
                    onClick={()=>confirmarFormulario()}
                    disabled={!formOK}
                    />
                    <Button
                    label="Limpiar"
                    icon= 'pi pi-eraser'
                    severity="secondary"
                    onClick={limpiar}
                    />
                </div>
            </div>
            </Card>
        </Fragment>
    )

}

export default Tarjeta