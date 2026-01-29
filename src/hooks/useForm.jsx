import {useState} from 'react';

const useForm = (data,onValid) => {
    const [form, setForm] = useState(data);
    const [error, setError] = useState([]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm({
            ...form,
            [name]: type === 'checkbox' ? checked : value
        });
    }

    const validation = () => {
        if (!onValid) return true;

        const errors =  onValid(form);
        setError(errors);
        return Object.keys(errors).length === 0;
    }
    return {form,handleChange,error,validation,setForm};
}

export default useForm;