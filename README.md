# How to add environment variable in IIS Server

- `Follow This Path: C:\Windows\System32\inetsrv\config\applicationHost.config.`
- Find the Application Pool option

```javascript
    <applicationPools>
      <add name="DefaultAppPool" />
        <add name="commonjsAPI" />
        <add name="workingCommonJSApi" />
        <add name="testingCommonJSApi" />
        <add name="webpack" />
        <add name="esbuild" />
        <!---- Application Name --/>
          <add name="VTSmernFrontend" managedRuntimeVersion="v4.0"managedPipelineMode="Integrated">
            <!-- <processModel ... /> -->
            <environmentVariables>
              <add name="GOOGLE_CAPTCHA_SITE_KEY" value="6Lfooh0rAAAAALlE37NmDvpRTqOwlvBseKKxQEkA" />
            </environmentVariables>
          </add>
        <applicationPoolDefaults managedRuntimeVersion="v4.0">
            <processModel identityType="ApplicationPoolIdentity" loadUserProfile="true" setProfileEnvironment="false" />
        </applicationPoolDefaults>
    </applicationPools>
```# TrackNovaVTS
