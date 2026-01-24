package com.claim

import android.app.Activity
import android.content.Intent
import android.graphics.Bitmap
import android.provider.MediaStore
import com.facebook.react.bridge.ActivityEventListener
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class CameraModule(reactContext: ReactApplicationContext) : 
    ReactContextBaseJavaModule(reactContext), ActivityEventListener {
    
    companion object {
        private const val REQUEST_IMAGE_CAPTURE = 1
    }
    
    private var capturePromise: Promise? = null

    init {
        reactContext.addActivityEventListener(this)
    }

    override fun getName(): String = "CameraModule"

    @ReactMethod
    fun captureImage(promise: Promise) {
        val activity = getCurrentActivity()
        if (activity == null) {
            promise.reject("NO_ACTIVITY", "Activity not available")
            return
        }
        
        capturePromise = promise
        val takePictureIntent = Intent(MediaStore.ACTION_IMAGE_CAPTURE)
        
        if (takePictureIntent.resolveActivity(activity.packageManager) != null) {
            activity.startActivityForResult(takePictureIntent, REQUEST_IMAGE_CAPTURE)
        } else {
            promise.reject("NO_CAMERA", "No camera app available")
            capturePromise = null
        }
    }

    override fun onActivityResult(
        activity: Activity,
        requestCode: Int, 
        resultCode: Int, 
        data: Intent?
    ) {
        if (requestCode == REQUEST_IMAGE_CAPTURE && capturePromise != null) {
            if (resultCode == Activity.RESULT_OK && data != null && data.extras != null) {
                val imageBitmap = data.extras!!.get("data") as Bitmap
                val uri = MediaStore.Images.Media.insertImage(
                    reactApplicationContext.contentResolver,
                    imageBitmap, 
                    "CameraCapture", 
                    "Image captured by camera"
                )
                capturePromise?.resolve(uri ?: "Failed to save image")
            } else {
                capturePromise?.reject("CAMERA_CANCELLED", "User cancelled or failed to capture")
            }
            capturePromise = null
        }
    }

    override fun onNewIntent(intent: Intent) {
        // Empty implementation
    }
}
