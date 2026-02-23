import {Routes, Route} from 'react-router-dom';
import { AddUser, UserDetails, UsersList } from '../pages';

export const Router = () => {
    return (
        <Routes>
            <Route path='/' element={<UsersList />} />
            <Route path='/add-user' element={<AddUser />} />
            <Route path='/users/:id' element={<UserDetails />} />
        </Routes>
    )
}