import axios from 'axios';

export const Add = ({ obj, prof, setProf }) => {
    return (<div className="container">
        <h2>Products</h2>
        {
            obj.length
                ?
                <table className="table table-warning table-bordered" style={{ fontFamily: "gabriola" }}>
                    <thead>
                        <tr>
                            <th>Titles</th>
                            <th>Images</th>
                            <th>Buttons</th>
                        </tr>
                    </thead>
                    <tbody>
                        {obj.map((elm, id) => {
                            return (<tr key={id}>
                                <td>{elm.title}</td>
                                <td>
                                    <img src={elm.image} width={90} height={90} />
                                </td>
                                <td>
                                    <button className="btn btn-warning" onClick={() => axios.get(`https://fakestoreapi.com/products/${elm.id}`).
                                        then(prof => {
                                            console.log(prof);
                                            setProf([prof.data])
                                        }).catch(console.log)}>See Details</button>
                                </td>
                            </tr>)
                        })}
                    </tbody>
                </table>
                :
                <></>
        }
    </div>)
}