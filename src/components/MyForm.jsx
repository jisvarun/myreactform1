import { useEffect, useState } from "react";


const MyForm = () => {
    const [formData, setFormData] = useState({
        full_name: '',
        email: '',
        password: ''
    });

    const [records, setRecords] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [editIndex, setEditIndex] = useState(null);

    useEffect(() => {
        const storedData = JSON.parse(localStorage.getItem("users")) || [];
        setRecords(storedData);
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const saveToLocalStorage = (data) => {
        localStorage.setItem("users", JSON.stringify(data));
    }

    const handleAdd = () => {
        if(!formData.full_name || !formData.email || !formData.password){
            alert("Please fill all fields");
            return;
        }

        const updateRecords = [...records, formData];
        setRecords(updateRecords);
        saveToLocalStorage(updateRecords);

        setFormData({full_name: "", email: "", password: ""});
    };

    const handleEdit = (index) => {
        setIsEditing(true);
        setEditIndex(index);
        setFormData(records[index]);
    };

    const handleUpdate = () => {
        if(editIndex === null) return;

        const updateRecords = [...records];
        updateRecords[editIndex] = formData;

        setRecords(updateRecords);
        saveToLocalStorage(updateRecords);

        setIsEditing(false);
        setEditIndex(null);
        setFormData({full_name: "", email: "", password: ""});
    };

    const handleDelete = (index) => {
        const confirmed = window.confirm("Are you sure want to delete this record?");
        if(!confirmed) return;

        const updateRecords = records.filter((_, i) => i !== index);
        setRecords(updateRecords);
        saveToLocalStorage(updateRecords);

        if(isEditing && editIndex === index){
            setIsEditing(false);
            setEditIndex(null);
            setFormData({full_name: '', email: '', password: ''});
        }
    };

    const handleCancelEdit = () => {
        setIsEditing(false);
        setEditIndex(null);
        setFormData({full_name: '', email: '', password: ''});
    };

    return (
        <>
            <div className="container">
                <div className="row d-flex justify-content-center">
                    <div className="col-6">
                        <div className="card shadow">
                            <div className="card-body">
                                <form>
                                    <div className="mb-3">
                                        <label for="fullName" className="form-label">Full Name</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="fullName"
                                            name="full_name"
                                            value={formData.full_name}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label for="email" className="form-label">Email address</label>
                                        <input
                                            type="email"
                                            className="form-control"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label for="password" className="form-label">Password</label>
                                        <input
                                            type="password"
                                            className="form-control"
                                            id="password"
                                            name="password"
                                            value={formData.password}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    {!isEditing ? (
                                        <button
                                            type="button"
                                            className="btn btn-success rounded-0"
                                            onClick={handleAdd}
                                        >
                                            Submit
                                        </button>
                                    ) : (
                                        <>
                                            <button
                                                type="button"
                                                className="btn btn-primary rounded-0 me-2"
                                                onClick={handleUpdate}
                                            >
                                                Update
                                            </button>
                                            <button
                                                type="button"
                                                className="btn btn-secondary rounded-0"
                                                onClick={handleCancelEdit}
                                            >
                                                Cancel
                                            </button>
                                        </>
                                    )}
                                </form>
                                <hr />
                                <h3 className="mt-4">Stored Users</h3>
                                {records.length === 0 ? (
                                    <p>No records found.</p>
                                ) : (
                                    <table className="table table-bordered">
                                        <thead>
                                            <tr>
                                                <th>#</th>
                                                <th>Full Name</th>
                                                <th>Email</th>
                                                <th>Password</th>
                                                <th style={{width: "180px"}}>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {records.map((item, index) => (
                                                <tr key={index}>
                                                    <td>{index + 1}</td>
                                                    <td>{item.full_name}</td>
                                                    <td>{item.email}</td>
                                                    <td>{item.password}</td>
                                                    <td>
                                                        <button
                                                        className="btn btn-sm btn-primary me-2"
                                                        type="button"
                                                        onClick={() => handleEdit(index)}
                                                        >
                                                            Edit
                                                        </button>
                                                        <button
                                                        className="btn btn-sm btn-danger"
                                                        type="button"
                                                        onClick={() => handleDelete(index)}
                                                        >
                                                            Delete
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                )}

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default MyForm;