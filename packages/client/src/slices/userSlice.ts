import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import { RootState } from '@/store'
import { SERVER_HOST } from '@/constants'
import { authApi, SignInRequest, User } from '@/api/authApi'

export type { User }

export interface UserState {
  data: User | null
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
  async (credentials: SignInRequest, { dispatch, rejectWithValue }) => {
    try {
      await authApi.signIn(credentials)
      return await dispatch(fetchUserThunk()).unwrap()
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Ошибка авторизации'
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
  },
})

export const { clearUserError } = userSlice.actions
export const selectUser = (state: RootState) => state.user.data
export const selectUserLoading = (state: RootState) => state.user.isLoading
export const selectUserInitialized = (state: RootState) =>
  state.user.isInitialized
export const selectUserError = (state: RootState) => state.user.error

export default userSlice.reducer
