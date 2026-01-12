

function Hero() {

    return (
        <main className="h-auto w-auto text-xs flex justify-center items-center m-10 font-snas overflow-hidden">

            <form className="flex justify-center items-center gap-8">

                <div className="hidden md:block">
                    <img className="h-140" src="src/assets/banner2.png" alt="Celular" />
                </div>

                <div className="flex flex-col items-center w-full max-w-[360px]">

                    <div className="flex flex-col items-center border-1 w-full max-w-md border-gray-400 rounded-sm">


                        <div className="flex flex-col items-center justify-center px-12 py-8">

                            <img className=" w-52" src="src/assets/logo_instagram.png" alt="" />
                            <input className="border-1 border-gray-400 rounded-sm py-2 px-4 w-2xs mt-10 mb-1" type="text" placeholder="  Numero de telefone, usuario ou E-mail" />
                            <input className="border-1 border-gray-400 rounded-sm py-2 px-4 w-2xs" type="text" placeholder="  Senha" />
                            <input className="bg-blue-600 w-full max-w-xs mt-4 hover:bg-blue-800 font-bold py-2 px-4 rounded cursor-pointer text-white" type="submit" value="Entrar" />

                        </div>


                        <div className="flex items-center flex-col">

                            <div className="relative flex items-center justify-center w-full my-4">

                                <div className="border-t border-slate-300 w-full"></div>

                                <p className="absolute bg-white px-2 text-slate-400 uppercase font-bold text-xs left-1/2 -translate-x-1/2">
                                    ou
                                </p>

                            </div>

                            <a className="flex mt-4 mb-2 font-bold" href="#">

                                <img className="w-5 h-5 mr-2" src="src/assets/logo_facebook.svg" alt="" />
                                <span className="text-sm text-blue-700">Entrar com o Facebook</span>

                            </a>

                            <a className="mb-6 mt-4 text-blue-600" href="#">Esqueceu a senha?</a>

                        </div>

                    </div>

                    <div className="border-1 border-gray-400 rounded-sm py-6 px-18 w-full mt-4">

                        <p>Não tem uma conta? <a className="text-blue-600 font-bold" href="#">Cadastre-se</a></p>

                    </div>

                    <p className="mt-4 mb-6 font-bold text-center">Obtenha o aplicativo.</p>

                    <div className="flex gap-2">

                        <a href="#">
                            <img className="w-30" src="src/assets/gplay_btn.png" alt="" />
                        </a>
                        
                        <a href="">
                            <img className="w-30" src="src/assets/apple_btn.png" alt="" />
                        </a>
                        

                    </div>

                </div>

            </form>

        </main>
    )

}

export default Hero