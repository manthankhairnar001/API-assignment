import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

interface UserFormProps {
  initialData: any;
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

export const UserForm = ({ initialData, onSubmit, onCancel }: UserFormProps) => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: initialData || { name: '', email: '', phone: '' }
  });

  useEffect(() => {
    if (initialData) {
      reset(initialData);
    } else {
      reset({ name: '', email: '', phone: '' });
    }
  }, [initialData, reset]);

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>{initialData ? 'Modify User Profile' : 'Create New System Record'}</h3>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-element">
            <label>Name</label>
            <input type="text" {...register('name', { required: 'Name is required' })} />
            {errors.name && <span className="input-err">{errors.name.message as string}</span>}
          </div>

          <div className="form-element">
            <label>Email Address</label>
            <input 
              type="email" 
              {...register('email', { 
                required: 'Email is required', 
                pattern: { value: /^\S+@\S+$/i, message: 'Invalid email format' } 
              })} 
            />
            {errors.email && <span className="input-err">{errors.email.message as string}</span>}
          </div>

          <div className="form-element">
            <label>Phone Number</label>
            <input type="text" {...register('phone', { required: 'Phone number is required' })} />
            {errors.phone && <span className="input-err">{errors.phone.message as string}</span>}
          </div>

          <div className="modal-actions-row">
            <button type="button" className="btn-secondary" onClick={onCancel}>Cancel</button>
            <button type="submit" className="btn-primary">
              {initialData ? 'Save Updates' : 'Add User'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default UserForm;