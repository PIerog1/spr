import React from "react";
import './IngredientList.css';
const List = ({ heading, skladniki }) => {
    const defaultMessage = "Brak pozycji do wyświetlenia";
    return (
        <>
            <h2>{heading}</h2>
            {skladniki.length > 0 ? (
                <ul>
                    {skladniki.map((skladniki, index) => (
                        <li key={index} className="prepared">{skladniki}</li>
                    ))}
                </ul>
            ) : (<p>{defaultMessage}</p>)
            }
        </>
    );
}
 
const Lista = () => {
    return (
    <>    
         <List heading="Skladniki" skladniki ={['Ogorek', 'Pomidor', 'Jajka']}/>
    </>
    );
}
 
export default Lista;