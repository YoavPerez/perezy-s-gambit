package com.yoav.openingdojo;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // The layout is designed to fit the screen exactly; the phone's font-size setting would otherwise enlarge
        // all text and push rows wider than the screen (sideways scrolling).
        getBridge().getWebView().getSettings().setTextZoom(100);
    }
}
