import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {useDebounce} from '../hooks/useDebounce';
import { UserType } from '../types';
import { UserForm } from '../components/UserForm';

export const UserList: React.FC = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState<UserType[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<UserType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchSearch, setSearchSearch] = useState<string>('');
  const [triggerNotification, setTriggerNotification] = useState<string | null>(null);
  const debouncedSearchTerm = useDebounce(searchSearch, 500);
  
  const [currentPage, setCurrentPage] = useState<number>(1);
  const usersPerPage = 5;

  const [isOpenModal, setIsOpenModal] = useState<boolean>(false);
  const [editingUser, setEditingUser] = useState<UserType | null>(null);

  interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}
  const fetchUsers = async (pageNum: number) => {
    try {
      setLoading(true);
      
      const response = await fetch(
        `https://api.freeapi.app/api/v1/public/randomusers?page=${pageNum}&limit=100`
      );
      
      if (!response.ok) {
        throw new Error('Network response was not stable');
      }
      
      const jsonResponse = await response.json();
      const incomingUsers = jsonResponse.data?.data || [];

      const formattedUsers = incomingUsers.map((apiUser: any) => ({
        id: apiUser.login?.uuid || String(apiUser.id),
        name: `${apiUser.name?.first || ''} ${apiUser.name?.last || ''}`.trim() || 'Anonymous User',
        email: apiUser.email || 'no-email@example.com',
        role: apiUser.role || 'User',
        avatar: apiUser.picture?.large || apiUser.picture?.medium || '',
        phone: apiUser.phone || '',
        address: `${apiUser.location?.city || ''}, ${apiUser.location?.country || ''}`.trim() || ''
      }));

      if (formattedUsers.length < 10) {
        setHasMore(false);
      }

      if (formattedUsers.length === 0) return;

      setUsers((prevUsers: any) => [...prevUsers, ...formattedUsers]);
      
    } catch (error) {
      console.error("Critical FreeAPI retrieval failure:", error);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchUsers(1);
  }, []);

  useEffect(() => {
    if (debouncedSearchTerm.trim() === '') {
      setFilteredUsers(users);
    } else {
      const lowerCaseSearch = debouncedSearchTerm.toLowerCase();
      const results = users.filter((user) => 
        user.name.toLowerCase().includes(lowerCaseSearch) ||
        user.email.toLowerCase().includes(lowerCaseSearch)
      );
      setFilteredUsers(results);
    }
    setCurrentPage(1);
  }, [debouncedSearchTerm, users]);

  const openModal = (user: UserType | null) => {
    setEditingUser(user);
    setIsOpenModal(true);
  };

  const handleFormSubmit = async (formData: any) => {
    if (editingUser) {
      try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/users/${editingUser.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        if (res.ok) {
          const updated = users.map(u => u.id === editingUser.id ? { ...u, ...formData } : u);
          setUsers(updated);
          setTriggerNotification('User updated successfully!');
          setIsOpenModal(false);
        }
      } catch (e) {
        setTriggerNotification('Failed to execute state operation.');
      }
    } else {
      const randomId = Math.floor(Math.random() * 12) + 1;
      const newUser: UserType = {
        id: (users.length + 1).toString(),
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        avatar: `https://reqres.in/img/faces/${randomId}-image.jpg`,
        address: ''
      };
      setUsers([newUser, ...users]);
      setTriggerNotification('User created successfully!');
      setIsOpenModal(false);
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this user profile?")) {
      try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, { method: 'DELETE' });
        if (res.ok) {
          setUsers(users.filter(u => u.id !== id));
          setTriggerNotification('User deleted successfully!');
        }
      } catch (e) {
        setTriggerNotification('Failed to communicate deletion sequence.');
      }
    }
  };

  useEffect(() => {
    if (triggerNotification) {
      const timer = setTimeout(() => setTriggerNotification(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [triggerNotification]);

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  if (loading) {
    return (
      <div className="profile-card-card-hover-react">
        <div className="table-no-data">Loading directory structure...</div>
      </div>
    );
  }

  return (
    <div className="profile-card-card-hover-react">
      {triggerNotification && (
        <div className="status-toast-notification">{triggerNotification}</div>
      )}

      <div className="card-header-row">
        <div>
          <h2>Registered System Users</h2>
        </div>
      </div>

      <div className="search-bar-container">
        <input
          type="text"
          className="search-input-field"
          placeholder="Search profiles by name or email..."
          value={searchSearch}
          onChange={(e) => setSearchSearch(e.target.value)}
        />
        <button onClick={() => openModal(null)} className="btn-add">
          +Add User
        </button>
      </div>

      <div className="table-responsive-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Avatar</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentUsers.length === 0 ? (
              <tr>
                <td colSpan={5} className="table-no-data">
                  No users found matching your search parameters.
                </td>
              </tr>
            ) : (
              currentUsers.map((user) => (
                <tr key={user.id}>
                  <td>
                    <img src={user.avatar} alt={user.name} />
                  </td>
                  <td style={{ fontWeight: 600, color: '#0f172a' }}>{user.name}</td>
                  <td style={{ color: '#64748b' }}>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>
                    <div className="action-button-group">
                      <button onClick={() => navigate(`/users/${user.id}`)}>
                        View
                      </button>
                      <button onClick={() => openModal(user)}>
                        Edit
                      </button>
                      <button onClick={() => handleDeleteUser(user.id)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="pagination-wrapper">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <span className="pagination-text">
            Page <strong>{currentPage}</strong> of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}

      {isOpenModal && (
        <div className="modal-overlay">
          <div>
            <UserForm
              initialData={editingUser}
              onSubmit={handleFormSubmit}
              onCancel={() => setIsOpenModal(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default UserList;

function setHasMore(arg0: boolean) {
  throw new Error('Function not implemented.');
}
