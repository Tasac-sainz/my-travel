import Estocolmo from "./images/estocolmo.jpeg"
import Amsterdam from "./images/amsterdam.jpeg"
import Valencia from "./images/valencia.jpeg"
import Granada from "./images/granada.jpeg"
import Madrid from "./images/madrid.jpeg"
import Londres from "./images/londres.jpeg"


function App() {

    const travel = [
        {
            id: 1,
            destiny: "Estocolmo",
            initialdate: "01/05/2025",
            finaldate: "01/06/2025",
            pic: Estocolmo,
            notes: "Qué frío hace en Suecia, abrígate bien.."
        },
        {
            id: 2,
            destiny: "Ámsterdam",
            initialdate: "15/02/2024",
            finaldate: "28/02/2024",
            pic: Amsterdam,
            notes: "Una pasada de ciudad!!!"
        },
        {
            id: 3,
            destiny: "Valencia",
            initialdate: "18/09/2025",
            finaldate: "15/10/2025",
            pic: Valencia,
            notes: "La mejor ciudad del mundo..."
        },
        {
            id: 4,
            destiny: "Granada",
            initialdate: "20/06/2025",
            finaldate: "10/07/2025",
            pic: Granada,
            notes: "La poesía nacen en el Mirador de San Nicolás"
        },
        {
            id: 5,
            destiny: "Madrid",
            initialdate: "04/01/2026",
            finaldate: "20/03/2026",
            pic: Madrid,
            notes: "Allá donde se cruzan los caminos"
        },
        {
            id: 6,
            destiny: "Londres",
            initialdate: "20/12/2025",
            finaldate: "31/12/2025",
            pic: Londres,
            notes: "It´s tea-time"
        }
    ]

    return (
        <>
            <h1>Colección de Viajes...</h1>
            <div className="travel-contain">
                <ul className="travel-list">
                    {travel.map((travel, i) => (
                        <li className="card" key={i}>
                            <div className="destiny">{travel.destiny}</div>
                            <div className="dates">
                                {travel.initialdate}
                                <p>-</p>
                                {travel.finaldate}</div>
                            <div className="img-div">
                                <img src={travel.pic} alt="imagen de la ciudad" className="img"/>
                            </div>
                            <div className="notes">{travel.notes}</div>

                        </li>
                    )
                    
                    )}
                </ul>
                </div>            
        </>
    )
}

export default App;
