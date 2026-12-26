import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { RootState } from '@/store'
import { authApi, SignInRequest } from '@/api/authApi'
import { UserResponse } from '@/api/userAPI'

export type { UserResponse }

export interface UserState {
  data: UserResponse | null
  isLoading: boolean
  isInitialized: boolean
  error: string | null
}

const initialState: UserState = {
  data: null,
  isLoading: false,
  isInitialized: false,
  error: null,
}

export const fetchUserThunk = createAsyncThunk(
  'user/fetchUserThunk',
  async (_, { rejectWithValue }) => {
    try {
      return await authApi.getUser()
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Не удалось получить данные'
      )
    }
  }
)

export const signInThunk = createAsyncThunk(
  'user/signInThunk',
  async (credentials: SignInRequest, { rejectWithValue }) => {
    try {
      await authApi.signIn(credentials)
      return await authApi.getUser()
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Ошибка авторизации'
      )
    }
  }
)

export const logoutThunk = createAsyncThunk(
  'user/logoutThunk',
  async (_, { rejectWithValue }) => {
    try {
      await authApi.resetSession()
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Ошибка завершения сессии'
      )
    }
  }
)

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    clearUserError: state => {
      state.error = null
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchUserThunk.pending, state => {
        state.isLoading = true
      })
      .addCase(fetchUserThunk.fulfilled, (state, { payload }) => {
        state.data = payload
        state.isLoading = false
        state.isInitialized = true
        state.error = null
      })
      .addCase(fetchUserThunk.rejected, state => {
        state.data = null
        state.isLoading = false
        state.isInitialized = true
      })
      .addCase(signInThunk.pending, state => {
        state.isLoading = true
        state.error = null
      })
      .addCase(signInThunk.fulfilled, (state, { payload }) => {
        state.data = payload
        state.isLoading = false
        state.isInitialized = true
        state.error = null
      })
      .addCase(signInThunk.rejected, (state, { payload }) => {
        state.isLoading = false
        state.error =
          typeof payload === 'string' ? payload : 'Неверный логин или пароль'
      })
      .addCase(logoutThunk.pending, state => {
        state.isLoading = true
        state.error = null
      })
      .addCase(logoutThunk.fulfilled, state => {
        state.data = null
        state.isLoading = false
      })
      .addCase(logoutThunk.rejected, (state, { payload }) => {
        state.isLoading = false
        state.error =
          typeof payload === 'string' ? payload : 'Не удалось завершить сессию'
      })
  },
})

export const { clearUserError } = userSlice.actions
export const selectUser = (state: RootState) => state.user.data

export default userSlice.reducer
