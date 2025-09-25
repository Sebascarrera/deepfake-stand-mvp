import React, { useRef, useEffect, useState } from 'react'
import * as faceapi from 'face-api.js'

export default function FaceSwap(){
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const [consent, setConsent] = useState(false)
  const [modelsLoaded, setModelsLoaded] = useState(false)
  const [targetImg, setTargetImg] = useState('/targets/target1.png')

  useEffect(()=>{
    async function loadModels(){
      try{
        const MODEL_URL = '/models'
        await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL)
        await faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL)
        setModelsLoaded(true)
      }catch(err){
        console.error('Error loading models', err)
      }
    }
    loadModels()
  }, [])

  useEffect(()=>{
    let rafId
    async function start(){
      if(!consent || !modelsLoaded) return

      try{
        const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 }, audio: false })
        videoRef.current.srcObject = stream
        await videoRef.current.play()

        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')

        const target = new Image()
        target.src = targetImg

        async function render(){
          if(videoRef.current.paused || videoRef.current.ended){
            rafId = requestAnimationFrame(render)
            return
          }

          ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height)

          const detection = await faceapi.detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions()).withFaceLandmarks()
          if(detection){
            const box = detection.detection.box
            const drawW = box.width * 1.15
            const drawH = box.height * 1.15
            const drawX = box.x - (drawW - box.width)/2
            const drawY = box.y - (drawH - box.height)/1.6

            ctx.save()
            ctx.globalAlpha = 0.95
            ctx.beginPath()
            ctx.ellipse(box.x + box.width/2, box.y + box.height/2, drawW/2, drawH/1.9, 0, 0, Math.PI*2)
            ctx.closePath()
            ctx.clip()

            ctx.drawImage(target, drawX, drawY, drawW, drawH)
            ctx.restore()

            ctx.fillStyle = 'rgba(255,255,255,0.9)'
            ctx.font = '16px monospace'
            ctx.fillText('DEMO - SINTÉTICO', 10, canvas.height - 10)
          } else {
            ctx.fillStyle = 'rgba(255,255,255,0.9)'
            ctx.font = '16px monospace'
            ctx.fillText('DEMO - SINTÉTICO', 10, canvas.height - 10)
          }
          rafId = requestAnimationFrame(render)
        }
        render()

      }catch(e){
        console.error('Permiso cámara denegado o error', e)
      }
    }
    start()

    return ()=>{
      cancelAnimationFrame(rafId)
      const s = videoRef.current && videoRef.current.srcObject
      if(s){
        const tracks = s.getTracks()
        tracks.forEach(t => t.stop())
      }
    }
  }, [consent, modelsLoaded, targetImg])

  function handleConsent(){
    setConsent(true)
  }

  function handleStop(){
    setConsent(false)
    const s = videoRef.current && videoRef.current.srcObject
    if(s){
      s.getTracks().forEach(t => t.stop())
      videoRef.current.srcObject = null
    }
  }

  function takePhoto(){
    if(!consent) return
    const canvas = canvasRef.current
    const data = canvas.toDataURL('image/png')
    const a = document.createElement('a')
    a.href = data
    a.download = 'demo-face-swap.png'
    a.click()
  }

  return (
    <div className="face-swap-root">
      {!consent ? (
        <div className="consent-card">
          <h2>DEMO EDUCATIVA</h2>
          <p>Su rostro será transformado en tiempo real. No se guardará nada por defecto. ¿Desea continuar?</p>
          <button onClick={handleConsent} className="btn-primary">Acepto - iniciar demo</button>
          <p className="small">Si no acepta, puede observar la pantalla sin activar la cámara.</p>
        </div>
      ) : (
        <div className="demo-area">
          <div className="video-wrap">
            <video ref={videoRef} style={{ display: 'none' }} playsInline muted></video>
            <canvas ref={canvasRef} width={640} height={480}></canvas>
          </div>

          <div className="controls">
            <label>Imagen de reemplazo:
              <select value={targetImg} onChange={e=>setTargetImg(e.target.value)}>
                <option value="/targets/target1.png">Avatar 1</option>
                <option value="/targets/target2.png">Avatar 2</option>
              </select>
            </label>
            <div className="buttons">
              <button onClick={takePhoto} className="btn">Descargar foto</button>
              <button onClick={handleStop} className="btn btn-danger">Detener</button>
            </div>
          </div>
        </div>
      )}

      <div className="notes">
        <p><strong>Modelos necesarios:</strong> Coloque los modelos de face-api.js en <code>/public/models</code>. (tiny_face_detector, face_landmark_68_model)</p>
      </div>
    </div>
  )
}
