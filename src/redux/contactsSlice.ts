import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Contact } from '../types';

const loadContacts = (): Contact[] => {
  return JSON.parse(localStorage.getItem('contacts') || '[]');
};

const saveContacts = (contacts: Contact[]): void => {
  localStorage.setItem('contacts', JSON.stringify(contacts));
};

const contactsSlice = createSlice({
  name: 'contacts',
  initialState: { list: loadContacts() },
  reducers: {
    add: (state, action: PayloadAction<{ userId: string; name: string; phone: string }>) => {
      const newContact: Contact = {
        id: Date.now().toString(),
        userId: action.payload.userId,
        name: action.payload.name,
        phone: action.payload.phone,
      };
      
      state.list.push(newContact);
      
      saveContacts(state.list);
    },
    
    update: (state, action: PayloadAction<Contact>) => {
      const index = state.list.findIndex(c => c.id === action.payload.id);
      
      if (index !== -1) {
        state.list[index] = action.payload;
        
        saveContacts(state.list);
      }
    },
    
    remove: (state, action: PayloadAction<string>) => {
      state.list = state.list.filter(c => c.id !== action.payload);
      
      saveContacts(state.list);
    },
  },
});

export const { add, update, remove } = contactsSlice.actions;
export default contactsSlice.reducer;
