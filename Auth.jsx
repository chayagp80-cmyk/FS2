import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ShineBorder } from "@/components/ui/shine-border"

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: ''
  })
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Save to localStorage for demo
    localStorage.setItem('user', JSON.stringify({
      name: isLogin ? 'User' : `${formData.firstName} ${formData.lastName}`,
      email: formData.email,
      loggedIn: true
    }))
    navigate('/')
  }

  return (
    <div className={`min-h-screen ${isLogin ? "bg-[url('https://as2.ftcdn.net/v2/jpg/16/55/66/29/1000_F_1655662935_r1n533jaYh5tWxzDTVzrj5VPnJmTlev4.jpg')] bg-cover bg-center" : "bg-[url('https://as1.ftcdn.net/v2/jpg/18/79/72/44/1000_F_1879724407_jAA1SlkK8UabYY9L3ScJ36CfIrKT75oU.jpg')] bg-cover bg-center"} flex items-center justify-center p-4`}>
      <Card className="relative w-full max-w-[400px] overflow-hidden">
        <ShineBorder shineColor={["#000000", "#333333", "#666666"]} />
        <CardHeader>
          <div className="flex mb-4">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 px-4 rounded-l-lg font-semibold ${
                isLogin ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 px-4 rounded-r-lg font-semibold ${
                !isLogin ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'
              }`}
            >
              Register
            </button>
          </div>
          <CardTitle>{isLogin ? 'Login' : 'Register'}</CardTitle>
          <CardDescription>
            {isLogin ? 'Enter your credentials to access your account' : 'Create your account to get started'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4">
              {!isLogin && (
                <>
                  <div className="grid gap-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" name="firstName" type="text" placeholder="John" value={formData.firstName} onChange={handleChange} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" name="lastName" type="text" placeholder="Doe" value={formData.lastName} onChange={handleChange} />
                  </div>
                </>
              )}
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" placeholder="name@example.com" value={formData.email} onChange={handleChange} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" name="password" type="password" value={formData.password} onChange={handleChange} />
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter>
          <Button className="w-full" onClick={handleSubmit}>
            {isLogin ? 'Sign In' : 'Sign Up'}
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}