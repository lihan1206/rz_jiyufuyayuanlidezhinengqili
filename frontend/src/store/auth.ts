import { atom } from 'recoil';

export const authState = atom({
    key: 'authState',
    default: {
        isAuthenticated: false,
        user: null as any,
        token: null as string | null
    }
});
