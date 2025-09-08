import http from '@lib/api/https';
import { create } from 'zustand';

export const useMySettings = create<SettingsType>((set) => ({
  // Define your state variables
  settings:{
    name:'SIPASTI Logo',
    logo_url:'/images/navigation-bar/logo.svg',
    region_code:'',
    type:'',
  },

  // Define actions to update the state
  fetchSettings: async () => {
    const data = await http.get<ApiResponse<ResponseSettingsType>>(
      'settings/public'
    ).then(({data}) => data.data )

    set({ settings:data })
  },
}))


export type SettingsType = {
  settings: ResponseSettingsType ,
  fetchSettings: () => Promise<void>;
}

type ResponseSettingsType={
  name: string,
  logo_url: string ,
  type: string,
  region_code: string,
}

type ApiResponse<T> = {
  message:string,
  status:'error' | 'success',
  data: T
}