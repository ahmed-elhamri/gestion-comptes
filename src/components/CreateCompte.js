import React, { useState } from 'react';
import { useMutation } from '@apollo/client';
import { SAVE_COMPTE } from '../graphql/mutations';
import { GET_ALL_COMPTES } from '../graphql/queries';

const CreateCompte = () => {
    const [solde, setSolde] = useState('');
    const [type, setType] = useState('COURANT');

    const [saveCompte] = useMutation(SAVE_COMPTE, {
        refetchQueries: [{ query: GET_ALL_COMPTES }],
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        await saveCompte({
            variables: {
                compte: {
                    solde: parseFloat(solde),
                    type,
                },
            },
        });
        setSolde('');
        setType('COURANT');
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="p-4 bg-white rounded shadow space-y-4"
        >
            <h2 className="text-xl font-bold">Créer un Compte</h2>

            <input
                type="number"
                placeholder="Solde initial"
                className="w-full border p-2 rounded"
                value={solde}
                onChange={(e) => setSolde(e.target.value)}
                required
            />

            <select
                className="w-full border p-2 rounded"
                value={type}
                onChange={(e) => setType(e.target.value)}
            >
                <option value="COURANT">Courant</option>
                <option value="EPARGNE">Épargne</option>
            </select>

            <button className="bg-blue-600 text-white px-4 py-2 rounded" type="submit">
                Enregistrer
            </button>
        </form>
    );
};

export default CreateCompte;
