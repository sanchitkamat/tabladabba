// Modal synthesis for training sounds: each hit is a bank of decaying sines plus shaped noise.
// gcc -O3 -march=native -ffast-math -fopenmp-simd -shared -fPIC synth.c -o /tmp/w/synth.so -lm
#include <math.h>
#include <stdint.h>
#include <string.h>
#include <xmmintrin.h>
static inline uint32_t xs(uint32_t *s){uint32_t x=*s;x^=x<<13;x^=x>>17;x^=x<<5;return *s=x;}
// one hit added into out[n]. m modes: f (Hz), g (1/s), a (amp). t0 = seconds since the strike at sample 0 (negative = strike comes later).
// stay: extra damping gs[] starts at time ts after the strike. glide: f *= 1 + gl*(1-exp(-t/gt)). contact: attack smoothing time.
void hit(float *restrict out,int n,float sr,int m0,const float *f,const float *g,const float *a,const float *gs,float ts,float gl,float gt,float contact,float t0){
  _mm_setcsr(_mm_getcsr()|0x8040); // tiny numbers count as zero, or dying notes get very slow
  enum{MX=64,B=32}; float C[MX],S[MX],A[MX],cw[MX],sw[MX]; int id[MX],m=0; for(int j=0;j<m0&&m<MX;j++) if(f[j]>25&&f[j]<.45f*sr&&fabsf(a[j])>1e-7f) id[m++]=j; 
  int i=0; double t=t0; if(t<0){i=(int)ceil(-t0*sr);t=t0+i/(double)sr;} for(int j=0;j<m;j++){ int q=id[j]; double ph=2*M_PI*f[q]*t; A[j]=a[q]*exp(-g[q]*t-gs[q]*(t>ts?t-ts:0)); C[j]=cos(ph)*A[j]; S[j]=sin(ph)*A[j]; }
  for(;i<n;){ // 32 samples at a time: constant pitch and loss inside a block
    float r=1+gl*(1-expf(-(float)t/gt)); int on=t>=ts; for(int j=0;j<m;j++){ int q=id[j]; float w=2*M_PI*f[q]*r/sr,k=expf(-(g[q]+(on?gs[q]:0))/sr); cw[j]=cosf(w)*k; sw[j]=sinf(w)*k; }
    int e=i+B<n?i+B:n; for(;i<e;i++){ float y=0; 
      _Pragma("omp simd reduction(+:y)") for(int j=0;j<m;j++){ y+=S[j]; float c2=C[j]*cw[j]-S[j]*sw[j]; S[j]=C[j]*sw[j]+S[j]*cw[j]; C[j]=c2; }
      out[i]+=t<contact?y*(.5f-.5f*cosf(M_PI*(float)t/contact)):y; t+=1.0/sr; } }
}
// band-shaped noise burst: one-pole low and high pass, exponential decay
void burst(float *out,int n,float sr,float t0,float amp,float dec,float lo,float hi,uint32_t seed){
  uint32_t s=seed|1; float a=1-expf(-2*M_PI*hi/sr),b=1-expf(-2*M_PI*lo/sr),y=0,z=0; int i0=t0<0?(int)(-t0*sr):0; double t=t0+i0/(double)sr; if(t<0)t=0;
  float e=amp*expf(-t/dec),k=expf(-1/(dec*sr)); for(int i=i0;i<n;i++){ float r=(xs(&s)/2147483648.f)-1; y+=a*(r-y); z+=b*(y-z); int u=i-i0; float at=t0<0&&u<20?u/20.f:1; out[i]+=e*at*(y-z); e*=k; if(e<1e-7f)break; }
}
