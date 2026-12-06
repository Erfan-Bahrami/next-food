import api from "@/lib/api";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";


export type RegisterPayload = {
    name: string;
  email: string;
  password: string; 
}

export const register = async(data:RegisterPayload) => {
    const res = await api.post("/api/auth/register", data)
    return res.data
}

const RegisterMutation = useMutation({
    mutationFn:register,
    onSuccess: () => {
        toast.success("srccuse")
    },
    onError: () => {
        toast.error("field")
    }
})

const HandleRegister = (data:RegisterPayload) => {
    RegisterMutation.mutate(data)
}