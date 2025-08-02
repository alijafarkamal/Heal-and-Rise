export interface RecordingState {
  isRecording: boolean;
  isPaused: boolean;
  duration: number;
  audioLevel: number;
}

export interface RecordingResult {
  audioBlob: Blob;
  duration: number;
  audioUrl: string;
}

class VoiceRecordingService {
  private mediaRecorder: MediaRecorder | null = null;
  private audioStream: MediaStream | null = null;
  private audioChunks: Blob[] = [];
  private startTime: number = 0;
  private audioContext: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private microphone: MediaStreamAudioSourceNode | null = null;
  private dataArray: Uint8Array | null = null;

  async requestPermission(): Promise<boolean> {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: 44100
        } 
      });
      
      // Test successful, stop the stream
      stream.getTracks().forEach(track => track.stop());
      return true;
    } catch (error) {
      console.error('Microphone permission denied:', error);
      return false;
    }
  }

  async startRecording(): Promise<void> {
    try {
      this.audioStream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: 44100
        } 
      });

      // Set up audio analysis for waveform visualization
      this.audioContext = new AudioContext();
      this.analyser = this.audioContext.createAnalyser();
      this.microphone = this.audioContext.createMediaStreamSource(this.audioStream);
      
      this.analyser.fftSize = 256;
      this.microphone.connect(this.analyser);
      // Create Uint8Array with proper ArrayBuffer to avoid TypeScript errors
      const bufferLength = this.analyser.frequencyBinCount;
      const arrayBuffer = new ArrayBuffer(bufferLength);
      this.dataArray = new Uint8Array(arrayBuffer);

      // Set up MediaRecorder
      this.mediaRecorder = new MediaRecorder(this.audioStream, {
        mimeType: 'audio/webm;codecs=opus'
      });

      this.audioChunks = [];
      this.startTime = Date.now();

      this.mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          this.audioChunks.push(event.data);
        }
      };

      this.mediaRecorder.start(100); // Collect data every 100ms
    } catch (error) {
      console.error('Failed to start recording:', error);
      throw new Error('Could not access microphone. Please check permissions.');
    }
  }

  pauseRecording(): void {
    if (this.mediaRecorder && this.mediaRecorder.state === 'recording') {
      this.mediaRecorder.pause();
    }
  }

  resumeRecording(): void {
    if (this.mediaRecorder && this.mediaRecorder.state === 'paused') {
      this.mediaRecorder.resume();
    }
  }

  async stopRecording(): Promise<RecordingResult> {
    return new Promise((resolve, reject) => {
      if (!this.mediaRecorder) {
        reject(new Error('No active recording'));
        return;
      }

      this.mediaRecorder.onstop = () => {
        const audioBlob = new Blob(this.audioChunks, { type: 'audio/webm;codecs=opus' });
        const audioUrl = URL.createObjectURL(audioBlob);
        const duration = Date.now() - this.startTime;

        // Clean up
        this.cleanup();

        resolve({
          audioBlob,
          duration,
          audioUrl
        });
      };

      this.mediaRecorder.stop();
    });
  }

  getAudioLevel(): number {
    if (!this.analyser || !this.dataArray) return 0;

    // Cast to fix TypeScript error - Web Audio API expects Uint8Array<ArrayBuffer>
    this.analyser.getByteFrequencyData(this.dataArray as any);
    
    // Calculate average audio level
    const sum = this.dataArray.reduce((acc, value) => acc + value, 0);
    const average = sum / this.dataArray.length;
    
    // Normalize to 0-1 range
    return average / 255;
  }

  getWaveformData(): number[] {
    if (!this.analyser || !this.dataArray) return Array(8).fill(0);

    // Cast to fix TypeScript error - Web Audio API expects Uint8Array<ArrayBuffer>
    this.analyser.getByteFrequencyData(this.dataArray as any);
    
    // Create simplified waveform (8 bars)
    const barCount = 8;
    const barWidth = Math.floor(this.dataArray.length / barCount);
    const waveform: number[] = [];

    for (let i = 0; i < barCount; i++) {
      const start = i * barWidth;
      const end = start + barWidth;
      const slice = this.dataArray.slice(start, end);
      const average = slice.reduce((acc, val) => acc + val, 0) / slice.length;
      waveform.push(average / 255); // Normalize to 0-1
    }

    return waveform;
  }

  private cleanup(): void {
    if (this.audioStream) {
      this.audioStream.getTracks().forEach(track => track.stop());
      this.audioStream = null;
    }

    if (this.audioContext) {
      this.audioContext.close();
      this.audioContext = null;
    }

    this.mediaRecorder = null;
    this.analyser = null;
    this.microphone = null;
    this.dataArray = null;
  }

  isRecording(): boolean {
    return this.mediaRecorder?.state === 'recording';
  }

  isPaused(): boolean {
    return this.mediaRecorder?.state === 'paused';
  }

  // Convert audio blob to base64 for storage
  async blobToBase64(blob: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        resolve(result.split(',')[1]); // Remove data:audio/webm;base64, prefix
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  // Convert base64 back to blob for playback
  base64ToBlob(base64: string, mimeType: string = 'audio/webm;codecs=opus'): Blob {
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);
    
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    
    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type: mimeType });
  }
}

export const voiceRecorder = new VoiceRecordingService();
