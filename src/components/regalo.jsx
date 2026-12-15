import { 
    useState, 
    useRef 
} from "react";
function verRegalo() {
    const [abierto, setAbierto] = useState(false);
    const audioRef = useRef(null);
    function abrirRegalo() {
        setAbierto(true);
        if(audioRef.current) {
            audioRef.current.play().catch(function() {
                alert("No se ha podido reproducir el audio.");
            });
        }
    }
    return (
        <div className="card tarjeta-regalo shadow text-center">
            <div className="card-body p-4">
                <h2 className="card-title">Un regalo para ti!</h2>
                {!abierto && (
                    <p className="card-text">Pulsa en el regalo para abrirlo.</p>
                )}
                <button className={abierto ? "regalo abierto" : "regalo"} onClick={abrirRegalo} disabled={abierto} aria-label="Abrir regalo de Navidad">
                    
                    <div className="tapa-regalo">
                        <div className="lazo"></div>
                    </div>

                    <div className="caja-regalo">
                        <div className="cinta-vertical"></div>
                        <div className="cinta-horizontal"></div>
                    </div>
                </button>
                <audio ref={audioRef} src="/audio/villancico.mp3" hidden></audio>                                                            
                {abierto && (

                    <div className="contenido-sorpresa">
                        <h2>¡Feliz Navidad y próspero Año Nuevo!</h2>
                        <p>Que esta Navidad esté llena de alegría, ilusión y buenos momentos con tus familiares y amigos.</p>    
                        <p> Que 2027 esté lleno de alegría, salud, ilusión y muchos buenos momentos. Que no falten las sonrisas, los sueños por cumplir y las personas especiales con las que compartirlos.</p>                                                                             
                        <img src="/img/gato_navidad.gif" alt="Gato navideño" className="gato-navidad"/>                                                                                                         
                        <p>¡Felices Fiestas!</p>                                    
                        <div className="nieve">
                            <span className="copo">❄</span>
                            <span className="copo">❄</span>
                            <span className="copo">❄</span>
                            <span className="copo">❄</span>
                            <span className="copo">❄</span>
                            <span className="copo">❄</span>
                            <span className="copo">❄</span>
                            <span className="copo">❄</span>
                            <span className="copo">❄</span>
                            <span className="copo">❄</span>
                            <span className="copo">❄</span>
                            <span className="copo">❄</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
export default verRegalo;