import { createContext, useContext } from 'react'
// True inside a Learn page's illustration window: the page has its own Ask box and facility cards,
// so the window shows only the 3D and the detail of what is open, and its questions go to that Ask box.
export const InLearn = createContext(false)
export const useInLearn = () => useContext(InLearn)
